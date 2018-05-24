// LINT_TAG FB51CD2E5C90D284064A385A7BEDEB811770BF51F4546FCD6FDC5598A89E80EA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.CustomElementCreateRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementCreateResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementDTO;
import com.tiptech.tipqaservices.dto.CustomElementDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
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
    
    public List<CustomElementDTO> getAllElements(CustomElementGetRequestDTO request) throws SQLException {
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
        return customElementsDto;
    }
    
    public CustomElementCreateResponseDTO createOrUpdateElement(CustomElementCreateRequestDTO request) throws SQLException{
        CustomElementCreateResponseDTO response = new CustomElementCreateResponseDTO();
        GUiCustomRecords customRecord = customElementDao.getLatestCustomRecord(request.getModuleFk(), request.getModuleRev());
        if(customRecord == null){
            //create one
            customRecord = new GUiCustomRecords();
            customRecord.setRevision(1);
            customRecord.setWhoModified(request.getLoginId());
            customRecord.setDateModified(dateUtils.getCurrentDBDate());
            customRecord.setRStatus("A");
            customRecord.setModuleName(request.getModuleName());
            customRecord.setModuleFk(request.getModuleFk());
            customRecord.setModuleRev(request.getModuleRev());
            boolean success = customElementDao.createOrUpdateCustomRecord(customRecord);
            if(success){
                this.saveElement(request, response, customRecord);
            }
        }else{
            this.saveElement(request, response, customRecord);
            if(response.isSuccess()){
                customRecord.setWhoModified(request.getLoginId());
                customRecord.setDateModified(dateUtils.getCurrentDBDate());
                customElementDao.createOrUpdateCustomRecord(customRecord);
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
            //Don't update existing record. Insert new row with incremented revision instead
            GUiElements newUiElement = new GUiElements();
            String[] propertiesToIgnore = { "GUiElementsPk" };
            PropertyHelper.copyProperties(uiElement, newUiElement, propertiesToIgnore);
            newUiElement.setRevision(newUiElement.getRevision() + 1);
            newUiElement.setRStatus("I");
            boolean success = customElementDao.createCustomElement(newUiElement, null);
            if(success){
                GUiCustomRecords customRecord = customElementDao.getCustomRecordByPk(newUiElement.getGUiCustomRecordsFk());
                customRecord.setWhoModified(request.getLoginId());
                customRecord.setDateModified(dateUtils.getCurrentDBDate());
                customElementDao.createOrUpdateCustomRecord(customRecord);
            }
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
        //Set old element rstatus to 'I'
//        oldUiElement.setRStatus("I");
//        customElementDao.createCustomElement(oldUiElement, null);
        //Create new element with updated data
        GUiElements uiElement = new GUiElements();
        uiElement.setLabel(request.getLabel()); 
        uiElement.setElementId(oldUiElement.getGUiElementsPk());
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
}
