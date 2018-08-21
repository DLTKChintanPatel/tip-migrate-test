// LINT_TAG C5EB1933A62C3C91DD41DC7F1E83A32915CE574327AAFE2228908A812CB79D17
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GUiElementsData;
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
//import com.tiptech.tipqaservices.dto.UpdateUiRecordsToElementsRelRequestDTO;
//import com.tiptech.tipqaservices.dto.UpdateUiRecordsToElementsRelResponseDTO;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "CustomDataCaptureService")
@Scope("singleton")
public class CustomDataCaptureService {
    
    final static Logger LOGGER = LogManager.getLogger(CustomDataCaptureService.class);
    
    @Autowired
    private CustomElementDAO customElementDao;
    
    @Autowired
    private OperationDAO operationDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private DateUtils dateUtils;
    
    public CustomElementActivationResponseDTO getActivationStatus(CustomElementActivationRequestDTO request){
        CustomElementActivationResponseDTO response = new CustomElementActivationResponseDTO();
        GUiCustomRecords customRecord = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev(), request.getModuleName());
        response.setCustomRecordDetail(customRecord);
        return response;
    }
    
    public CustomElementActivationResponseDTO updateRecordsToElementsRelation(EnableCustomDataCaptureRequestDTO request) throws SQLException{
        CustomElementActivationResponseDTO response = new CustomElementActivationResponseDTO();
//        long oldCustomRecordPk = 0;
//        long newCustomRecordPk = 0;
        Date currentDate = dateUtils.getCurrentDBDate();
        GUiCustomRecords customRecord = customElementDao.getLatestCustomRecord(request.getModuleFk(), request.getModuleRev(), request.getModuleName());
        if(customRecord == null){
            //If GUiCustomRecords for most recent version of operation code not found, check for maximum of old revision
            GUiCustomRecords lastMaxVersioned = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev(), request.getModuleName());
            customRecord = new GUiCustomRecords();
            this.initNewCustomRecord(customRecord, request.getModuleName(), request.getModuleFk(), request.getModuleRev());
            if(lastMaxVersioned != null){
                customRecord.setRevision(lastMaxVersioned.getRevision() + 1);
            }
        }else{
            customRecord.setRevision(customRecord.getRevision() + 1);
        }
        customRecord.setEnableCustomDataCapture(request.isEnableDataCapture()? "T" : "F");
        customRecord.setWhoModified(request.getLoginId());
        customRecord.setDateModified(currentDate);
        //Do not update existing record. Always create new record with updated revision
        GUiCustomRecords customRecordToSave = new GUiCustomRecords();
//        oldCustomRecordPk = customRecord.getGUiCustomRecordsPk();
        String[] propertiesToIgnore = {"GUiCustomRecordsPk"};
        PropertyHelper.copyProperties(customRecord, customRecordToSave, propertiesToIgnore);
        boolean success = customElementDao.createOrUpdateCustomRecord(customRecordToSave);
//        newCustomRecordPk = customRecordToSave.getGUiCustomRecordsPk();
        response.setCustomRecordDetail(customRecordToSave);
        //update the relation table
        if(success){
            GUiRecordsToElements operationToCustomRecordRelation = null;
            for(long elmentPk: request.getUiElementsPks().keySet()) {
                operationToCustomRecordRelation = new GUiRecordsToElements(customRecordToSave.getGUiCustomRecordsPk(), elmentPk, request.getUiElementsPks().get(elmentPk));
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
//        this.copyRecordsToElementsRelations(oldCustomRecordPk, newCustomRecordPk);
        return response;
    }
    
    public CustomElementGetResponseDTO getElementsByCustomRecord(CustomElementGetRequestDTO request) throws SQLException {
        CustomElementGetResponseDTO response = new CustomElementGetResponseDTO();
        GUiCustomRecords latestCustomRecord = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev(), request.getModuleName());
        List<GUiRecordsToElements> recordsToElementsRel = new ArrayList<>();
        if(latestCustomRecord != null) {
            recordsToElementsRel = customElementDao.getElementsByCustomRecord(latestCustomRecord.getGUiCustomRecordsPk());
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
            //TODO: Copy custom_records to elements relations
            if(success){
                for(CustomElementDTO oldElement : oldElements){
                    GUiElements newElement = new GUiElements();
                    String[] propertiesToIgnore = { "GUiElementsPk", "elementId" , "revision", "attributes"};
                    PropertyHelper.copyProperties(oldElement, newElement, propertiesToIgnore);
//                    newElement.setGUiCustomRecordsFk(customRecord.getGUiCustomRecordsPk());
                    newElement.setRevision(1);
                    newElement.setRStatus("A");
                    customElementDao.createCustomElement(newElement, oldElement.getAttributes());
                }
            }
        }
        //Else is not possible since we are creating new operation code
        return response;
    }
    
//    public UpdateUiRecordsToElementsRelResponseDTO updateRecordsToElementsRelation(UpdateUiRecordsToElementsRelRequestDTO request) throws SQLException{
//        UpdateUiRecordsToElementsRelResponseDTO response = new UpdateUiRecordsToElementsRelResponseDTO();
//        GUiCustomRecords customRecord = customElementDao.getLatestCustomRecord(request.getModuleFk(), request.getModuleRev());
//        if(customRecord == null) {
//            //create one using last max versioned
//            GUiCustomRecords lastMaxVersioned = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev());
//            customRecord = new GUiCustomRecords();
//            this.initNewCustomRecord(customRecord, request.getModuleName(), request.getModuleFk(), request.getModuleRev());
//            customRecord.setWhoModified(request.getLoginId());
//            customRecord.setDateModified(dateUtils.getCurrentDBDate());
//            if(lastMaxVersioned != null) {
//                customRecord.setEnableCustomDataCapture(lastMaxVersioned.getEnableCustomDataCapture());
//                customRecord.setRevision(lastMaxVersioned.getRevision() + 1);
//            }
//            boolean success = customElementDao.createOrUpdateCustomRecord(customRecord);
//            //update the relation table
//            if(success){
//                response.setCustomRecordDetail(customRecord);
//                GUiRecordsToElements operationToCustomRecordRelation = null;
//                for(long elmentPk: request.getUiElementsPks().keySet()) {
//                    operationToCustomRecordRelation = new GUiRecordsToElements(customRecord.getGUiCustomRecordsPk(), elmentPk, request.getUiElementsPks().get(elmentPk));
//                    customElementDao.updateRecordsToElementsRelation(operationToCustomRecordRelation);
//                }
//            }
//        } else {
//            //First update the G_UI_CUSTOM_RECORDS
//            customRecord.setRevision(customRecord.getRevision() + 1);
//            customRecord.setWhoModified(request.getLoginId());
//            customRecord.setDateModified(dateUtils.getCurrentDBDate());
//            //Do not update existing record. Always create new record with updated revision
//            GUiCustomRecords customRecordToSave = new GUiCustomRecords();
//            String[] propertiesToIgnore1 = {"GUiCustomRecordsPk"};
//            PropertyHelper.copyProperties(customRecord, customRecordToSave, propertiesToIgnore1);
//            boolean success = customElementDao.createOrUpdateCustomRecord(customRecordToSave);
//            response.setCustomRecordDetail(customRecordToSave);
//            //update the relation table
//            if(success) {
//                response.setCustomRecordDetail(customRecord);
//                GUiRecordsToElements operationToCustomRecordRelation = null;
//                for(long elmentPk: request.getUiElementsPks().keySet()) {
//                    operationToCustomRecordRelation = new GUiRecordsToElements(customRecord.getGUiCustomRecordsPk(), elmentPk, request.getUiElementsPks().get(elmentPk));
//                    customElementDao.updateRecordsToElementsRelation(operationToCustomRecordRelation);
//                }
//            }
//        }
//        return response;
//    }
//    
//    private void copyRecordsToElementsRelations(long oldCustomRecordPk, long newCustomRecordPk) {
//        if( oldCustomRecordPk != 0 ) {
//            List<GUiRecordsToElements> recordsToElementsRel = customElementDao.getElementsByCustomRecord(oldCustomRecordPk);
////            List<Long> allElementsPk = recordsToElementsRel.stream().map(GUiRecordsToElements::getGUiElementsPk).collect(Collectors.toList());
////            List<GUiElements> uiElements = customElementDao.getAllElementsByPk(allElementsPk);
//            GUiRecordsToElements operationToCustomRecordRelation = null;
//            for(GUiRecordsToElements relationToCopy: recordsToElementsRel) {
//                operationToCustomRecordRelation = new GUiRecordsToElements(newCustomRecordPk, relationToCopy.getGUiElementsPk(), relationToCopy.getIsRequired());
//                customElementDao.updateRecordsToElementsRelation(operationToCustomRecordRelation);
//            }
//        }
//    }
    
//    public CustomElementDeleteResponseDTO deleteElement(CustomElementDeleteRequestDTO request) throws SQLException{
//        CustomElementDeleteResponseDTO response = new CustomElementDeleteResponseDTO();
//        GUiElements uiElement = customElementDao.getUiElementByPk(request.getGUiElementsPk());
//        if(uiElement == null){
//            response.setMessage("ELEMENT_NOT_FOUND");
//        }else{
//            GUiCustomRecords customRecord = new GUiCustomRecords();
//            GUiCustomRecords lastMaxVersioned = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev());
//            this.initNewCustomRecord(customRecord, request.getModuleName(), request.getModuleFk(), request.getModuleRev());
//            customRecord.setWhoModified(request.getLoginId());
//            customRecord.setDateModified(dateUtils.getCurrentDBDate());
//            if(lastMaxVersioned != null){
//                customRecord.setEnableCustomDataCapture(lastMaxVersioned.getEnableCustomDataCapture());
//                customRecord.setRevision(lastMaxVersioned.getRevision() + 1);
//            }
//            boolean success = customElementDao.createOrUpdateCustomRecord(customRecord);
//            if(success){
//                 //Don't update existing record. Insert new row with incremented revision instead
//                GUiElements newUiElement = new GUiElements();
//                String[] propertiesToIgnore = { "GUiElementsPk" };
//                PropertyHelper.copyProperties(uiElement, newUiElement, propertiesToIgnore);
//                newUiElement.setRevision(newUiElement.getRevision() + 1);
//                newUiElement.setRStatus("I");
////                newUiElement.setGUiCustomRecordsFk(customRecord.getGUiCustomRecordsPk());
//                success = customElementDao.createCustomElement(newUiElement, null);
//            }
//            response.setCustomRecordDetail(customRecord);
//            response.setSuccess(success);
//        }
//        return response;
//    }
    
    public void saveElement(CustomElementCreateRequestDTO request, CustomElementCreateResponseDTO response) throws SQLException {
        if(request.getGUiElementsPk() == 0){//Create
            List<GUiElements> customElements = customElementDao.findCustomElements(request.getLabel(), request.getElementType(), request.getBusinessUnit());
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
    
    public CustomElementSaveResponseDTO saveElementData(CustomElementSaveRequestDto request) throws SQLException{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(request.getCustomElementsData() != null && !request.getCustomElementsData().isEmpty()) {
            List<CustomElementDataDTO> customElementData = request.getCustomElementsData();
            success = this.saveCustomElementData(customElementData, request.getLoginId(), request.getModuleSn());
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
    }
    
    public boolean saveCustomElementData(List<CustomElementDataDTO> elementDataList, String whoModified, long moduleSn) throws SQLException{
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
        List<GUiElements> customElements = customElementDao.findCustomElements(request.getLabel(), request.getElementType(), request.getBusinessUnit());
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
//          newUiElement.setGUiCustomRecordsFk(customRecord.getGUiCustomRecordsPk());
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
