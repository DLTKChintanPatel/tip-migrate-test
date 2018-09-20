// LINT_TAG 95B0E20D81A01B65C76B73520A9A088C1806F101937A0A44AA3C85E0EE1950D4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.google.gson.Gson;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GUiElementsData;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.dto.GNotificationCreateUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CustomElementActivationRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementActivationResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementAuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementCreateRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementCreateResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementDTO;
import com.tiptech.tipqaservices.dto.CustomElementDataDTO;
import com.tiptech.tipqaservices.dto.CustomElementDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetByPkDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementSaveRequestDto;
import com.tiptech.tipqaservices.dto.CustomElementSaveResponseDTO;
import com.tiptech.tipqaservices.dto.DataSegmentAuditTrailDTO;
import com.tiptech.tipqaservices.dto.EnableCustomDataCaptureRequestDTO;
import com.tiptech.tipqaservices.dto.FindCustomElementsRequestDTO;
import com.tiptech.tipqaservices.dto.FindCustomElementsResponseDTO;
import java.sql.Clob;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.antlr.stringtemplate.StringTemplate;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;


@Service(value = "CustomDataCaptureService")
@Scope("singleton")
public class CustomDataCaptureService {

    public class AttributeClass {
        
        private int duration;

        public int getDuration() {
            return duration;
        }

        public void setDuration(int duration) {
            this.duration = duration;
        }        
    }
    
    public class FormattingCondition {
        private List<Format> formattingConditions;

        public List<Format> getFormattingConditions() {
            return formattingConditions;
        }

        public void setFormattingConditions(List<Format> formattingConditions) {
            this.formattingConditions = formattingConditions;
        }
    }
    
    public class Format {
        private String color;
        private String operator;
        private String value;
        private boolean sendNotification;

        public String getColor() {
            return color;
        }

        public String getOperator() {
            return operator;
        }

        public String getValue() {
            return value;
        }

        public boolean isSendNotification() {
            return sendNotification;
        }

        public void setColor(String color) {
            this.color = color;
        }

        public void setOperator(String operator) {
            this.operator = operator;
        }

        public void setValue(String value) {
            this.value = value;
        }

        public void setSendNotification(boolean sendNotification) {
            this.sendNotification = sendNotification;
        }        
    }    
    final static Logger LOGGER = LogManager.getLogger(CustomDataCaptureService.class);
    
    @Autowired
    private CustomElementDAO customElementDao;
    
    @Autowired
    private OperationDAO operationDAO;
    
    @Autowired
    private GUserSettingsDAO gUserSettingsDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private NotificationService notificationService;
    
    public CustomElementActivationResponseDTO getActivationStatus(CustomElementActivationRequestDTO request){
        CustomElementActivationResponseDTO response = new CustomElementActivationResponseDTO();
        GUiCustomRecords customRecord = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev(), request.getModuleName());
        response.setCustomRecordDetail(customRecord);
        return response;
    }
    
    public CustomElementActivationResponseDTO updateRecordsToElementsRelation(EnableCustomDataCaptureRequestDTO request) throws SQLException{
        CustomElementActivationResponseDTO response = new CustomElementActivationResponseDTO();
        Date currentDate = dateUtils.getCurrentDBDate();
        GUiCustomRecords customRecord = customElementDao.getLatestCustomRecord(request.getModuleFk(), request.getModuleRev(), request.getModuleName());
        GUiCustomRecords originalCustomRecord = new GUiCustomRecords();
        boolean canHaveElementInOtherScreen = false;
        if(customRecord == null){
            //If GUiCustomRecords for most recent version of operation code not found, check for maximum of old revision
            GUiCustomRecords lastMaxVersioned = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev(), request.getModuleName());
            customRecord = new GUiCustomRecords();
            this.initNewCustomRecord(customRecord, request.getModuleName(), request.getModuleFk(), request.getModuleRev());
            if(lastMaxVersioned != null){
                customRecord.setRevision(lastMaxVersioned.getRevision() + 1);
            }
        }else{
            canHaveElementInOtherScreen = true;
            BeanUtils.copyProperties(customRecord, originalCustomRecord);
            customRecord.setRevision(customRecord.getRevision() + 1);
        }
        customRecord.setEnableCustomDataCapture(request.isEnableDataCapture()? "T" : "F");
        customRecord.setWhoModified(request.getLoginId());
        customRecord.setDateModified(currentDate);
        //Do not update existing record. Always create new record with updated revision
        GUiCustomRecords customRecordToSave = new GUiCustomRecords();
        String[] propertiesToIgnore = {"GUiCustomRecordsPk"};
        PropertyHelper.copyProperties(customRecord, customRecordToSave, propertiesToIgnore);
        
        //This block only applies to only if we have elements grouped by screen name such as NC (eventually CA, AM)
        //This code doesn't  apply to operation code since elements are not grouped by screen name there.
        List<CustomElementDTO> elementInOtherScreen = new ArrayList<>();
        if(canHaveElementInOtherScreen && !StringHelper.isNullorEmpty(request.getScreenName())) {
            CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
            customElementRequest.setModuleFk(originalCustomRecord.getModuleFk());
            customElementRequest.setModuleRev(originalCustomRecord.getModuleRev());
            customElementRequest.setModuleName(request.getModuleName());
            //Get all elements regardless of screen name
            CustomElementGetResponseDTO customElementsForForOtherScreen = this.getElementsByCustomRecord(customElementRequest); 
            //Remove those which are cureenly in opened screen where user is adding/removing elements 
            for(Iterator<CustomElementDTO> iterator = customElementsForForOtherScreen.getElements().iterator(); iterator.hasNext(); ){            
                CustomElementDTO oldElement = iterator.next();
                if(!StringHelper.isNullorEmpty(oldElement.getScreenName()) && oldElement.getScreenName().equals(request.getScreenName())) {
                    iterator.remove();
                }
            }
            elementInOtherScreen = customElementsForForOtherScreen.getElements();
        }
        
        boolean success = customElementDao.createOrUpdateCustomRecord(customRecordToSave);
        response.setCustomRecordDetail(customRecordToSave);
        //update the relation table
        if(success){
            GUiRecordsToElements operationToCustomRecordRelation = null;
            for(long elmentPk: request.getUiElementsPks().keySet()) {
                operationToCustomRecordRelation = new GUiRecordsToElements(customRecordToSave.getGUiCustomRecordsPk(), elmentPk, request.getUiElementsPks().get(elmentPk), request.getScreenName());
                customElementDao.updateRecordsToElementsRelation(operationToCustomRecordRelation);
            }
            //Copy the elements of other screen in relation table with updated GUiRecordsToElements revision
            for(CustomElementDTO element: elementInOtherScreen) {
                operationToCustomRecordRelation = new GUiRecordsToElements(customRecordToSave.getGUiCustomRecordsPk(), element.getGUiElementsPk(), element.getIsRequired(), element.getScreenName());
                customElementDao.updateRecordsToElementsRelation(operationToCustomRecordRelation);
            }
            
            //Update Operation code revision
            if(customRecordToSave.getModuleName().equals("SN")) {
                OperationCodeQueryRequestDTO operationCodeRequest =  new OperationCodeQueryRequestDTO();
                operationCodeRequest.setGOperationPk(customRecordToSave.getModuleFk());
                List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
                GOperation operation = operationDAO.getOperationCodeQueryResult(operationCodeRequest, businessUnits).getOperationCodeList().get(0);
                operation.setRevision(operation.getRevision() + 1);
                operation.setDateModified(currentDate);
                operation.setWhoModified(request.getLoginId());
                operationDAO.saveOrUpdateOperationCode(operation, false);
                response.setOperationRecord(operation);
                response.setOperationUpdated(Boolean.TRUE);
            }
        }
        //Need to insert new relation records for every G_UI_COSTOM_RECORDS insertion, else associated elements to current operation will be lost
        return response;
    }
    
    public CustomElementGetResponseDTO getElementsByCustomRecord(CustomElementGetRequestDTO request) throws SQLException {
        CustomElementGetResponseDTO response = new CustomElementGetResponseDTO();
        GUiCustomRecords latestCustomRecord = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev(), request.getModuleName());
        List<GUiRecordsToElements> recordsToElementsRel = new ArrayList<>();
        if(latestCustomRecord != null) {
            recordsToElementsRel = customElementDao.getElementsByCustomRecord(latestCustomRecord.getGUiCustomRecordsPk(), request.getScreenName());
        }
        List<Long> allElementsPk = recordsToElementsRel.stream().map(GUiRecordsToElements::getGUiElementsPk).collect(Collectors.toList());
        Map<Long, GUiRecordsToElements> allElementsMap = recordsToElementsRel.stream().collect(Collectors.toMap(GUiRecordsToElements::getGUiElementsPk, Function.identity()));
        List<GUiElements> uiElements = new ArrayList<>();
        if(!allElementsPk.isEmpty()) {
            uiElements = customElementDao.getAllElementsByPk(allElementsPk);
        }
        List<CustomElementDTO> customElementsDto = new ArrayList<>();
        for(GUiElements element : uiElements){
            CustomElementDTO customElement = new CustomElementDTO();
            String[] propertiesToIgnore = {"attributes"};
            PropertyHelper.copyProperties(element, customElement, propertiesToIgnore);
            if(element.getAttributes() != null){
                Clob clobObject = element.getAttributes();
                String clobString = clobObject.getSubString(1, (int) clobObject.length());
                customElement.setAttributes(clobString);
            }
            GUiRecordsToElements currentElementRelation = allElementsMap.get(element.getGUiElementsPk());
            if(currentElementRelation != null) {
                customElement.setIsRequired(currentElementRelation.getIsRequired()); 
                customElement.setScreenName(currentElementRelation.getScreenName()); 
            } else {
                customElement.setIsRequired("F");
            }
            customElementsDto.add(customElement);
        }
        response.setElements(customElementsDto);
        response.setCustomRecordDetail(latestCustomRecord);
        return response;
    }
    
    public CustomElementCreateResponseDTO copyElementsToNewRecord(List<CustomElementDTO> oldElements, long moduleFk, long moduleRev, String moduleName, String loginId, String enableCustomDataCapture) throws SQLException{
        CustomElementCreateResponseDTO response = new CustomElementCreateResponseDTO();
        GUiCustomRecords customRecord = customElementDao.getLatestCustomRecord(moduleFk, moduleRev, moduleName);
        if(customRecord == null){
            //create one
            customRecord = new GUiCustomRecords();
            this.initNewCustomRecord(customRecord, moduleName, moduleFk, moduleRev);
            customRecord.setWhoModified(loginId);
            customRecord.setEnableCustomDataCapture(enableCustomDataCapture);
            customRecord.setDateModified(dateUtils.getCurrentDBDate());
            boolean success = customElementDao.createOrUpdateCustomRecord(customRecord);
            //Copy custom_records to elements relations
            if(success){
                List<Long> allElementsPk = oldElements.stream().map(CustomElementDTO::getGUiElementsPk).collect(Collectors.toList());
                Map<Long, GUiRecordsToElements> elementsMap = new HashMap<>();
                for(CustomElementDTO elementDto : oldElements){
                    GUiRecordsToElements elementProp = new GUiRecordsToElements();
                    elementProp.setIsRequired(elementDto.getIsRequired());
                    elementProp.setScreenName(elementDto.getScreenName());
                    elementsMap.put(elementDto.getGUiElementsPk(), elementProp);
                }
                GUiRecordsToElements operationToCustomRecordRelation = null;
                for(long elmentPk: allElementsPk) {
                    operationToCustomRecordRelation = new GUiRecordsToElements(customRecord.getGUiCustomRecordsPk(), elmentPk, elementsMap.get(elmentPk).getIsRequired(), elementsMap.get(elmentPk).getScreenName());
                    customElementDao.updateRecordsToElementsRelation(operationToCustomRecordRelation);
                }
            }
        }
        //Else is not possible since we are creating new operation code
        return response;
    }
    
    public void saveElement(CustomElementCreateRequestDTO request, CustomElementCreateResponseDTO response) throws SQLException {
        if(request.getGUiElementsPk() == 0){//Create
            List<GUiElements> customElements = customElementDao.findCustomElements(request.getLabel(), request.getElementType(), request.getBusinessUnit(), request.getAppliesToOperation(), request.getAppliesToNc(), request.getAppliesToOperation());
            if(!customElements.isEmpty()) {
                response.setMessage("DUPLICATE_DATA_SEGMENT_ALREADY_EXIST");
            } else {
                this.createNewElement(request, response);
            }
        }else{//Update
            this.updateElement(request, response);
        }
    }
    
    public CustomElementGetSaveDataResponseDTO getSavedData(CustomElementGetSaveDataRequestDTO request) throws SQLException{
        CustomElementGetSaveDataResponseDTO response = new CustomElementGetSaveDataResponseDTO();
        if(request.getElementId()!= null && !request.getElementId().isEmpty()) {
            List<Long> elementIdList = request.getElementId();
            List<GUiElementsData> savedData = customElementDao.getSavedDataBySn(request.getModuleSn(), elementIdList);
            response.setCustomElementsData(savedData);
        }
        return response;
    }
    
    public CustomElementSaveResponseDTO saveElementData(CustomElementSaveRequestDto request) throws SQLException, Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(request.getCustomElementsData() != null && !request.getCustomElementsData().isEmpty()) {
            List<CustomElementDataDTO> customElementData = request.getCustomElementsData();
            success = this.saveCustomElementData(customElementData, request.getLoginId(), request.getModuleSn(), request.getWorkOrder(), request.getOperationCode(), request.getStepOrder());
        }
        response.setSuccess(success);
        return response;
    }
       
    public void createNewElement(CustomElementCreateRequestDTO request, CustomElementCreateResponseDTO response) throws SQLException{
        GUiElements uiElement = new GUiElements();
        this.initializeCustomElement(uiElement, request);
        uiElement.setRevision(1);
        boolean success = customElementDao.createCustomElement(uiElement, request.getAttributes());
        CustomElementDTO elementDto = new CustomElementDTO();
        PropertyHelper.copyProperties(uiElement, elementDto);
        response.setElement(elementDto);
        response.setSuccess(success);
    }
    
    public void updateElement(CustomElementCreateRequestDTO request, CustomElementCreateResponseDTO response) throws SQLException{
        GUiElements oldUiElement = customElementDao.getUiElementByPk(request.getGUiElementsPk());   
        //Create new element with updated data
        GUiElements uiElement = new GUiElements();
        this.initializeCustomElement(uiElement, request);
        uiElement.setElementId(oldUiElement.getElementId());
        uiElement.setRevision(oldUiElement.getRevision()+1);
        boolean success = customElementDao.createCustomElement(uiElement, request.getAttributes());
        CustomElementDTO elementDto = new CustomElementDTO();
        PropertyHelper.copyProperties(uiElement, elementDto);
        response.setElement(elementDto);
        response.setSuccess(success);
    }
    
    private void initializeCustomElement(GUiElements uiElement, CustomElementCreateRequestDTO request) throws SQLException {
        uiElement.setLabel(request.getLabel()); 
        uiElement.setElementType(request.getElementType());
        uiElement.setRStatus("A");
        uiElement.setRevision(1);
        uiElement.setWhoModified(request.getLoginId());
        uiElement.setDateModified(dateUtils.getCurrentDBDate());
        uiElement.setMruCapable(request.getMruCapable());
        uiElement.setGroupName(request.getGroupName());
        uiElement.setBusinessUnit(request.getBusinessUnit());
        uiElement.setAppliesToOperation(request.getAppliesToOperation());
        uiElement.setAppliesToNc(request.getAppliesToNc());
        uiElement.setAppliesToRi(request.getAppliesToRi());
    }
    
    public boolean saveCustomElementData(List<CustomElementDataDTO> elementDataList, String whoModified, long moduleSn, String workOrder, String operationCode, long stepOrder) throws SQLException, Exception {
        boolean success = true;
        for(CustomElementDataDTO elementData : elementDataList){
            GUiElementsData gUiElementsDataOld = customElementDao.getAlreadySavedData(elementData.getElementId(), moduleSn);
            GUiElementsData gUiElementsData = new GUiElementsData();
            if(gUiElementsDataOld != null) {
                if((StringHelper.isNullorEmpty(gUiElementsDataOld.getElementValue())? StringHelper.isNullorEmpty(elementData.getElementValue()) : gUiElementsDataOld.getElementValue().equals(elementData.getElementValue()))
                    && (StringHelper.isNullorEmpty(gUiElementsDataOld.getElementValue2()) ? StringHelper.isNullorEmpty(elementData.getElementValue2()) : gUiElementsDataOld.getElementValue2().equals(elementData.getElementValue2()))
                    && (StringHelper.isNullorEmpty(gUiElementsDataOld.getElementValue3()) ? StringHelper.isNullorEmpty(elementData.getElementValue3()) : gUiElementsDataOld.getElementValue3().equals(elementData.getElementValue3()))){
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(gUiElementsDataOld, gUiElementsData);
                gUiElementsData.setGUiElementsDataPk(0);
                gUiElementsData.setRevision(gUiElementsData.getRevision() + 1);
            } else {
                gUiElementsData.setRevision(1);     
                gUiElementsData.setElementId(elementData.getElementId());
                gUiElementsData.setModuleSn(moduleSn);
            }
            gUiElementsData.setElementValue(elementData.getElementValue());
            gUiElementsData.setElementValue2(elementData.getElementValue2());
            gUiElementsData.setElementValue3(elementData.getElementValue3());
            gUiElementsData.setWhoModified(whoModified);
            gUiElementsData.setDateModified(dateUtils.getCurrentDBDate()); 
            success = customElementDao.saveOrUpdateElementData(gUiElementsData);
            
            GUiElements gUiElement = customElementDao.getUiElementByElementId(elementData.getElementId());
            if(gUiElement != null && gUiElement.getElementType().equals("timeControlled")) {
                final String settingType = "4";
                final String genericName = "GLOBAL_SETTING";
                final String specificName = "SFE_LIST_SETTINGS";
                
                GUserSettings gUserSettings = gUserSettingsDAO.getGUserSettings(whoModified, settingType, genericName, specificName);
                if(gUserSettings != null) {
                    FormattingCondition formatConditions = new Gson().fromJson(gUserSettings.getLData().getSubString(1, (int) gUserSettings.getLData().length()), FormattingCondition.class);
                    AttributeClass attributeClass = new Gson().fromJson(gUiElement.getAttributes().getSubString(1, (int) gUiElement.getAttributes().length()), AttributeClass.class);
                    Date enteredDate = null;
                    if(gUiElementsData.getElementValue2() != null) {
                        SimpleDateFormat formatter = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss");
                        enteredDate = formatter.parse(gUiElementsData.getElementValue2());
                    }
                    
                    boolean isDeletedExisting = false;
                    for(Format format: formatConditions.formattingConditions) {
                        if(format.isSendNotification()) {
                            GNotificationCreateUpdateRequestDTO gNotificationCreateUpdateRequestDTOForEmail = new GNotificationCreateUpdateRequestDTO();
                            GNotificationCreateUpdateRequestDTO gNotificationCreateUpdateRequestDTOForText = new GNotificationCreateUpdateRequestDTO();
                            gNotificationCreateUpdateRequestDTOForEmail.setRecipientTo(whoModified);
                            gNotificationCreateUpdateRequestDTOForEmail.setNotificationType("E");
                            gNotificationCreateUpdateRequestDTOForEmail.setModuleSn(moduleSn);
                            gNotificationCreateUpdateRequestDTOForEmail.setBusinessUnit(gUiElement.getBusinessUnit());
                            gNotificationCreateUpdateRequestDTOForEmail.setModuleName("SN"); //As we are geeting only SN module's custom elements
                                
                            if(gUiElementsData.getElementValue2() != null && gUiElementsData.getElementValue3() == null) { 
                                String template = "This is an alert for the following:\nWork Order: $workOrder$\nOperation Code: $operationCode$"
                                        + "\nStep Order: $stepOrder$\n\nLabel of Time Duration element: $elementLabel$"
                                        + "\nStart Time: $startTime$\nTotal Duration: $totalDuration$\nRemaining Time: $remainingTime$";
                                StringTemplate notificationTemplate = new StringTemplate(template);
                                int percentCompleted = Integer.parseInt(format.getValue());
                                int remainingTime = 600*(100 - percentCompleted)*attributeClass.getDuration();
                                String remainingTimeText =String.format("%d:%d:%d",
                                        TimeUnit.MILLISECONDS.toHours(remainingTime),
                                        TimeUnit.MILLISECONDS.toMinutes(remainingTime) -  
                                        TimeUnit.HOURS.toMinutes(TimeUnit.MILLISECONDS.toHours(remainingTime)),
                                        TimeUnit.MILLISECONDS.toSeconds(remainingTime) - 
                                        TimeUnit.MINUTES.toSeconds(TimeUnit.MILLISECONDS.toMinutes(remainingTime)));
                                notificationTemplate.setAttribute("workOrder", workOrder);
                                notificationTemplate.setAttribute("operationCode", operationCode);
                                notificationTemplate.setAttribute("stepOrder", stepOrder);
                                notificationTemplate.setAttribute("elementLabel", gUiElement.getLabel());
                                notificationTemplate.setAttribute("startTime", gUiElementsData.getElementValue2());
                                notificationTemplate.setAttribute("totalDuration", attributeClass.getDuration());
                                notificationTemplate.setAttribute("remainingTime", remainingTimeText);
                                gNotificationCreateUpdateRequestDTOForEmail.setMessageText(notificationTemplate.toString());
                                gNotificationCreateUpdateRequestDTOForEmail.setEnteredDatetime(enteredDate);
                                // need to write proper condition
                                
                                Calendar cal = Calendar.getInstance();
                                cal.setTime(enteredDate);
                                cal.add(Calendar.MILLISECOND, 600*percentCompleted*attributeClass.getDuration());

                                gNotificationCreateUpdateRequestDTOForEmail.setScheduledDatetime(cal.getTime());
                                
                                if(!isDeletedExisting) {
                                    gNotificationCreateUpdateRequestDTOForEmail.setIsDeleting(true);
                                    gNotificationCreateUpdateRequestDTOForEmail.setRStatus("I");
                                    gNotificationCreateUpdateRequestDTOForEmail.setComments("Cancel task because of update start time.");
                                    notificationService.deleteNotification(gNotificationCreateUpdateRequestDTOForEmail);
                                    isDeletedExisting = true;
                                    gNotificationCreateUpdateRequestDTOForEmail.setIsDeleting(false);
                                    gNotificationCreateUpdateRequestDTOForEmail.setComments(null);
                                }
                                gNotificationCreateUpdateRequestDTOForEmail.setRStatus("A");
                                gNotificationCreateUpdateRequestDTOForEmail.setIsCreating(true);
                                BeanUtils.copyProperties(gNotificationCreateUpdateRequestDTOForEmail, gNotificationCreateUpdateRequestDTOForText);
                                gNotificationCreateUpdateRequestDTOForText.setNotificationType("T");
                                notificationService.createOrUpdateNotification(gNotificationCreateUpdateRequestDTOForEmail);
                                notificationService.createOrUpdateNotification(gNotificationCreateUpdateRequestDTOForText);
                            } else if(gUiElementsData.getElementValue2() == null && gUiElementsData.getElementValue3() == null) {
                                gNotificationCreateUpdateRequestDTOForEmail.setRStatus("I");
                                gNotificationCreateUpdateRequestDTOForEmail.setComments("Cancel task because of Un-Stamp start time.");
                                gNotificationCreateUpdateRequestDTOForEmail.setIsDeleting(true);
                                notificationService.deleteNotification(gNotificationCreateUpdateRequestDTOForEmail);
                                break;
                            }
                        }
                    }
                }
            }
        }
        return success;
    }
    
    
    public void initNewCustomRecord(GUiCustomRecords customRecord, String moduleName, long moduleFk, long moduleRev) {
        customRecord.setRevision(1);
        customRecord.setRStatus("A");
        customRecord.setEnableCustomDataCapture("F");   //Default
        customRecord.setModuleName(moduleName);
        customRecord.setModuleFk(moduleFk);
        customRecord.setModuleRev(moduleRev);
    }
    
    public FindCustomElementsResponseDTO findCutomElements(FindCustomElementsRequestDTO request) throws SQLException {
        FindCustomElementsResponseDTO response = new FindCustomElementsResponseDTO();
        List<GUiElements> customElements = customElementDao.findCustomElements(request.getLabel(), request.getElementType(), request.getBusinessUnit(), request.getAppliesToOperation(), request.getAppliesToNc(), request.getAppliesToRi());
        List<CustomElementDTO> customElementsDto = new ArrayList<>();
        for(GUiElements element : customElements){
            CustomElementDTO customElement = new CustomElementDTO();
            String[] propertiesToIgnore = {"attributes"};
            PropertyHelper.copyProperties(element, customElement, propertiesToIgnore);
            if(element.getAttributes() != null){
                Clob clobObject = element.getAttributes();
                String clobString = clobObject.getSubString(1, (int) clobObject.length());
                customElement.setAttributes(clobString);
            }
            customElementsDto.add(customElement);
        }
        response.setCustomElements(customElementsDto);
        return response;
    }
    
    public CustomElementResponseDTO getElementByPk(CustomElementGetByPkDTO request) throws SQLException {
        CustomElementResponseDTO response = new CustomElementResponseDTO();
        GUiElements uiElement = customElementDao.getUiElementByPk(request.getGUiElementsPk());
        CustomElementDTO customElement = new CustomElementDTO();
        String[] propertiesToIgnore = {"attributes"};
        PropertyHelper.copyProperties(uiElement, customElement, propertiesToIgnore);
        if(uiElement.getAttributes() != null){
            Clob clobObject = uiElement.getAttributes();
            String clobString = clobObject.getSubString(1, (int) clobObject.length());
            customElement.setAttributes(clobString);
        }
        response.setCustomElement(customElement);
        return response;
    }
    
    public CustomElementCreateResponseDTO createOrUpdateCustomElement(CustomElementCreateRequestDTO request) throws SQLException{
        CustomElementCreateResponseDTO response = new CustomElementCreateResponseDTO();
        this.saveElement(request, response);
        return response;
    }
    
    public CustomElementDeleteResponseDTO deleteCustomElement(CustomElementDeleteRequestDTO request) throws SQLException{
        CustomElementDeleteResponseDTO response = new CustomElementDeleteResponseDTO();
        GUiElements uiElement = customElementDao.getUiElementByPk(request.getGUiElementsPk());
        if(uiElement == null){
            response.setMessage("ELEMENT_NOT_FOUND");
        }else{
            //Don't update existing record. Insert new row with incremented revision instead
            GUiElements newUiElement = new GUiElements();
            String[] propertiesToIgnore = { "GUiElementsPk" };
            PropertyHelper.copyProperties(uiElement, newUiElement, propertiesToIgnore);
            newUiElement.setRevision(newUiElement.getRevision() + 1);
            newUiElement.setRStatus("I");
            newUiElement.setWhoModified(request.getLoginId());
            newUiElement.setDateModified(dateUtils.getCurrentDBDate());
            boolean success = customElementDao.createCustomElement(newUiElement, null);            
            response.setSuccess(success);
        }
        return response;
    }
    
    public DataSegmentAuditTrailDTO getSegmentAuditTrail(CustomElementAuditTrailRequestDTO request) throws SQLException {
        DataSegmentAuditTrailDTO response = new DataSegmentAuditTrailDTO();
        List<GUiElements> customElements = customElementDao.getSegmentAuditTrail(request.getElementId());
        List<CustomElementDTO> customElementsDto = new ArrayList<>();
        for(GUiElements element : customElements){
            CustomElementDTO customElement = new CustomElementDTO();
            String[] propertiesToIgnore = {"attributes"};
            PropertyHelper.copyProperties(element, customElement, propertiesToIgnore);
            if(element.getAttributes() != null){
                Clob clobObject = element.getAttributes();
                String clobString = clobObject.getSubString(1, (int) clobObject.length());
                customElement.setAttributes(clobString);
            }
            customElementsDto.add(customElement);
        }
        response.setCustomElements(customElementsDto);
        return response;
    }
}
