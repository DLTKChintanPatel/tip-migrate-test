// LINT_TAG B083D75E5A8A0ABBE07B77F6365C05249E8200BEEB3B8261C917EB9C2940C3A7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GUiElementsData;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.CustomElementActivationRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementActivationResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementCreateRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementCreateResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementDTO;
import com.tiptech.tipqaservices.dto.CustomElementDataDTO;
import com.tiptech.tipqaservices.dto.CustomElementDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementSaveRequestDto;
import com.tiptech.tipqaservices.dto.CustomElementSaveResponseDTO;
import com.tiptech.tipqaservices.dto.EnableCustomDataCaptureRequestDTO;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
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
    private DateUtils dateUtils;
    
    public CustomElementActivationResponseDTO getActivationStatus(CustomElementActivationRequestDTO request){
        CustomElementActivationResponseDTO response = new CustomElementActivationResponseDTO();
        GUiCustomRecords customRecord = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev());
        response.setCustomRecordDetail(customRecord);
        return response;
    }
    
    public CustomElementActivationResponseDTO updateActivationStatus(EnableCustomDataCaptureRequestDTO request) throws SQLException{
        CustomElementActivationResponseDTO response = new CustomElementActivationResponseDTO();
        GUiCustomRecords customRecord = customElementDao.getLatestCustomRecord(request.getModuleFk(), request.getModuleRev());
        if(customRecord == null){
            GUiCustomRecords lastMaxVersioned = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev());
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
        customRecord.setDateModified(dateUtils.getCurrentDBDate());
        //Do not update existing record. Always create new record with updated revision
        GUiCustomRecords customRecordToSave = new GUiCustomRecords();
        String[] propertiesToIgnore = {"GUiCustomRecordsPk"};
        PropertyHelper.copyProperties(customRecord, customRecordToSave, propertiesToIgnore);
        customElementDao.createOrUpdateCustomRecord(customRecordToSave);
        response.setCustomRecordDetail(customRecordToSave);
        return response;
    }
    
    public CustomElementGetResponseDTO getAllElements(CustomElementGetRequestDTO request) throws SQLException {
        CustomElementGetResponseDTO response = new CustomElementGetResponseDTO();
        List<GUiCustomRecords> allCustomRecords = customElementDao.getAllCustomRecord(request.getModuleFk(), request.getModuleRev());
        List<Long> allCustomRecordsPk = allCustomRecords.stream().map(GUiCustomRecords::getGUiCustomRecordsPk).collect(Collectors.toList());
        List<GUiElements> elementsByModule = new ArrayList<>();
        if(!allCustomRecords.isEmpty()){
            elementsByModule = customElementDao.getAllCustomElements(allCustomRecordsPk, request.getModuleRev());
        }
        List<CustomElementDTO> customElementsDto = new ArrayList<>();
        for(GUiElements element : elementsByModule){
            CustomElementDTO customElement = new CustomElementDTO();
            String[] propertiesToIgnore = {"attributes"};
            PropertyHelper.copyProperties(element, customElement, propertiesToIgnore);
            if(element.getAttributes() !=null){
                Clob clobObject = element.getAttributes();
                String clobString = clobObject.getSubString(1, (int) clobObject.length());
                customElement.setAttributes(clobString);
            }
            customElementsDto.add(customElement);
        }
        GUiCustomRecords latestCustomRecord = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev());
        response.setElements(customElementsDto);
        response.setCustomRecordDetail(latestCustomRecord);
        return response;
    }
    
    public CustomElementCreateResponseDTO copyElementsToNewRecord(List<CustomElementDTO> oldElements, long moduleFk, long moduleRev, String moduleName, String loginId, String enableCustomDataCapture) throws SQLException{
        CustomElementCreateResponseDTO response = new CustomElementCreateResponseDTO();
        GUiCustomRecords customRecord = customElementDao.getLatestCustomRecord(moduleFk, moduleRev);
        if(customRecord == null){
            //create one
            customRecord = new GUiCustomRecords();
            this.initNewCustomRecord(customRecord, moduleName, moduleFk, moduleRev);
            customRecord.setWhoModified(loginId);
            customRecord.setEnableCustomDataCapture(enableCustomDataCapture);
            customRecord.setDateModified(dateUtils.getCurrentDBDate());
            boolean success = customElementDao.createOrUpdateCustomRecord(customRecord);
            if(success){
                for(CustomElementDTO oldElement : oldElements){
                    GUiElements newElement = new GUiElements();
                    String[] propertiesToIgnore = { "GUiElementsPk", "elementId" , "revision", "attributes"};
                    PropertyHelper.copyProperties(oldElement, newElement, propertiesToIgnore);
                    newElement.setGUiCustomRecordsFk(customRecord.getGUiCustomRecordsPk());
                    newElement.setRevision(1);
                    newElement.setRStatus("A");
                    customElementDao.createCustomElement(newElement, oldElement.getAttributes());
                }
            }
        }
        return response;
    }
    
    public CustomElementCreateResponseDTO createOrUpdateElement(CustomElementCreateRequestDTO request) throws SQLException{
        CustomElementCreateResponseDTO response = new CustomElementCreateResponseDTO();
        GUiCustomRecords customRecord = customElementDao.getLatestCustomRecord(request.getModuleFk(), request.getModuleRev());
        if(customRecord == null){
            //create one using last max versioned
            GUiCustomRecords lastMaxVersioned = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev());
            customRecord = new GUiCustomRecords();
            this.initNewCustomRecord(customRecord, request.getModuleName(), request.getModuleFk(), request.getModuleRev());
            customRecord.setWhoModified(request.getLoginId());
            customRecord.setDateModified(dateUtils.getCurrentDBDate());
            if(lastMaxVersioned != null){
                customRecord.setEnableCustomDataCapture(lastMaxVersioned.getEnableCustomDataCapture());
                customRecord.setRevision(lastMaxVersioned.getRevision() + 1);
            }
            boolean success = customElementDao.createOrUpdateCustomRecord(customRecord);
            if(success){
                this.saveElement(request, response, customRecord);
                response.setCustomRecordDetail(customRecord);
            }
        }else{
            //First update the G_UI_CUSTOM_RECORDS
            customRecord.setRevision(customRecord.getRevision() + 1);
            customRecord.setWhoModified(request.getLoginId());
            customRecord.setDateModified(dateUtils.getCurrentDBDate());
            //Do not update existing record. Always create new record with updated revision
            GUiCustomRecords customRecordToSave = new GUiCustomRecords();
            String[] propertiesToIgnore1 = {"GUiCustomRecordsPk"};
            PropertyHelper.copyProperties(customRecord, customRecordToSave, propertiesToIgnore1);
            boolean success = customElementDao.createOrUpdateCustomRecord(customRecordToSave);
            response.setCustomRecordDetail(customRecordToSave);
            //Then update the actual element
            if(success){
                this.saveElement(request, response, customRecordToSave);   
            }
        }
        return response;
    }
    
    public CustomElementDeleteResponseDTO deleteElement(CustomElementDeleteRequestDTO request) throws SQLException{
        CustomElementDeleteResponseDTO response = new CustomElementDeleteResponseDTO();
        GUiElements uiElement = customElementDao.getUiElementByPk(request.getGUiElementsPk());
        if(uiElement == null){
            response.setMessage("ELEMENT_NOT_FOUND");
        }else{
            GUiCustomRecords customRecord = new GUiCustomRecords();
            GUiCustomRecords lastMaxVersioned = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev());
            this.initNewCustomRecord(customRecord, request.getModuleName(), request.getModuleFk(), request.getModuleRev());
            customRecord.setWhoModified(request.getLoginId());
            customRecord.setDateModified(dateUtils.getCurrentDBDate());
            if(lastMaxVersioned != null){
                customRecord.setEnableCustomDataCapture(lastMaxVersioned.getEnableCustomDataCapture());
                customRecord.setRevision(lastMaxVersioned.getRevision() + 1);
            }
            boolean success = customElementDao.createOrUpdateCustomRecord(customRecord);
            if(success){
                 //Don't update existing record. Insert new row with incremented revision instead
                GUiElements newUiElement = new GUiElements();
                String[] propertiesToIgnore = { "GUiElementsPk" };
                PropertyHelper.copyProperties(uiElement, newUiElement, propertiesToIgnore);
                newUiElement.setRevision(newUiElement.getRevision() + 1);
                newUiElement.setRStatus("I");
                newUiElement.setGUiCustomRecordsFk(customRecord.getGUiCustomRecordsPk());
                success = customElementDao.createCustomElement(newUiElement, null);
            }
            response.setCustomRecordDetail(customRecord);
            response.setSuccess(success);
        }
        return response;
    }
    
    public void saveElement(CustomElementCreateRequestDTO request, CustomElementCreateResponseDTO response, GUiCustomRecords customRecord) {
        if(request.getGUiElementsPk() == 0){//Create
            this.createNewElement(request, response, customRecord);
        }else{//Update
            this.updateElement(request, response, customRecord);
        }
    }
    
    public CustomElementGetSaveDataResponseDTO getSavedData(CustomElementGetSaveDataRequestDTO request) throws SQLException{
        CustomElementGetSaveDataResponseDTO response = new CustomElementGetSaveDataResponseDTO();
        if(request.getgUiElementsFk()!= null && !request.getgUiElementsFk().isEmpty()) {
            List<Long> gUiElementsFkList = request.getgUiElementsFk();
            List<GUiElementsData> savedData = customElementDao.getSavedDataBySn(request.getModuleSn(), gUiElementsFkList);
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
       
    public void createNewElement(CustomElementCreateRequestDTO request, CustomElementCreateResponseDTO response, GUiCustomRecords customRecord){
            GUiElements uiElement = new GUiElements();
            uiElement.setLabel(request.getLabel()); 
            uiElement.setElementType(request.getElementType());
            uiElement.setRevision(1);
            uiElement.setRStatus("A");
            uiElement.setIsRequired(request.getIsRequired());
            uiElement.setMruCapable(request.getMruCapable());
            uiElement.setGroupName(request.getGroupName());
            uiElement.setGUiCustomRecordsFk(customRecord.getGUiCustomRecordsPk());
            boolean success = customElementDao.createCustomElement(uiElement, request.getAttributes());
            CustomElementDTO elementDto = new CustomElementDTO();
            PropertyHelper.copyProperties(uiElement, elementDto);
            response.setElement(elementDto);
            response.setSuccess(success);
    }
    
    public void updateElement(CustomElementCreateRequestDTO request, CustomElementCreateResponseDTO response, GUiCustomRecords customRecord){
        GUiElements oldUiElement = customElementDao.getUiElementByPk(request.getGUiElementsPk());   
        //Create new element with updated data
        GUiElements uiElement = new GUiElements();
        uiElement.setLabel(request.getLabel()); 
        uiElement.setElementId(oldUiElement.getElementId());
        uiElement.setElementType(request.getElementType());
        uiElement.setRevision(oldUiElement.getRevision()+1);
        uiElement.setRStatus("A");
        uiElement.setIsRequired(request.getIsRequired());
        uiElement.setMruCapable(request.getMruCapable());
        uiElement.setGroupName(request.getGroupName());
        uiElement.setGUiCustomRecordsFk(customRecord.getGUiCustomRecordsPk());
        boolean success = customElementDao.createCustomElement(uiElement, request.getAttributes());
        CustomElementDTO elementDto = new CustomElementDTO();
        PropertyHelper.copyProperties(uiElement, elementDto);
        response.setElement(elementDto);
        response.setSuccess(success);
    }
    
    public boolean saveCustomElementData(List<CustomElementDataDTO> elementDataList, String whoModified, long moduleSn) throws SQLException{
        boolean success = true;
        for(CustomElementDataDTO elementData : elementDataList){
            GUiElementsData gUiElementsDataOld = customElementDao.getAlreadySavedData(elementData.getGUiElementsFk(), moduleSn);
            GUiElementsData gUiElementsData = new GUiElementsData();
            if(gUiElementsDataOld != null) {
                if(gUiElementsDataOld.getElementValue() == null? elementData.getElementValue() == null : gUiElementsDataOld.getElementValue().equals(elementData.getElementValue())){
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(gUiElementsDataOld, gUiElementsData);
                gUiElementsData.setGUiElementsDataPk(0);
                gUiElementsData.setRevision(gUiElementsData.getRevision() + 1);
            } else {
                gUiElementsData.setRevision(1);     
                gUiElementsData.setGUiElementsFk(elementData.getGUiElementsFk());
                gUiElementsData.setModuleSn(moduleSn);
            }
            gUiElementsData.setElementValue(elementData.getElementValue());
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
}
