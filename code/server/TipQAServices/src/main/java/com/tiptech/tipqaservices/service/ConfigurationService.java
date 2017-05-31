/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.SupplierProcessCapabilityDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.SrPCodeStatus;
import com.tiptech.tipqadatamodel.domain.SrVendorType;
import com.tiptech.tipqaservices.dto.CodeCreateRequestDTO;
import com.tiptech.tipqaservices.dto.CodeRequestDTO;
import com.tiptech.tipqaservices.dto.CodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierTypeListingResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "ConfigurationService")
@Scope("singleton")
public class ConfigurationService {
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private SupplierProcessCapabilityDAO processCapabilityDAO;
    
    public List<SrPCodeStatus> getCapabilities(CodeRequestDTO request){
        List<SrPCodeStatus> capabilities = new ArrayList<>();
        List<String> businessUnits = getBusinessUnitsList(request.getBusinessUnit());
        capabilities = processCapabilityDAO.getCapabilityCodesList(businessUnits);
        return capabilities;
    }

    public CodeUpdateResponseDTO createCapabilityCode(CodeCreateRequestDTO request){
        SrPCodeStatus capabilityCode = new SrPCodeStatus();
        capabilityCode.setStatusCode(request.getCode()); 
        capabilityCode.setStatusDesc(request.getDescription());
        capabilityCode.setRStatus("A"); 
        capabilityCode.setBusinessUnit(request.getBusinessUnit());
        boolean isSuccess = processCapabilityDAO.createOrUpdateCapabilityCode(capabilityCode);
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        response.setIsSuccess(isSuccess);
        return response;
    }
    
    public CodeUpdateResponseDTO updateCapabilityCode(CodeUpdateRequestDTO request){
        List<String> businessUnits = getBusinessUnitsList(request.getBusinessUnit());
        SrPCodeStatus capabilityCode = processCapabilityDAO.getCapabilityCode(request.getBusinessUnit(), businessUnits);
        
        if(request.isDoDeleteCode()){
            capabilityCode.setRStatus("I");
        }else{
            if(request.isIsDescriptionChanged()){
                capabilityCode.setStatusDesc(request.getDescription());
            } 
        }
        boolean capabilities = processCapabilityDAO.createOrUpdateCapabilityCode(capabilityCode);
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        response.setIsSuccess(capabilities);
        return response;
    }
    
    
    public List<String> getBusinessUnitsList(String businessUnit){
        
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        List<String> businessUnitsList = new ArrayList<>();
        businessUnitsList.add(businessUnit);
        businessUnitsList.add(gBusinessUnit.getParentBu());
        
        return businessUnitsList;
    }
    
    public SupplierTypeListingResponseDTO getSupplierTypes(CodeRequestDTO request){
        SupplierTypeListingResponseDTO supplierTypeResponse = new SupplierTypeListingResponseDTO();
        List<SrVendorType> tempSrVendorTypeList = new ArrayList<>();
        List<String> businessUnits = getBusinessUnitsList(request.getBusinessUnit());
        tempSrVendorTypeList = processCapabilityDAO.getSupplierTypesList(businessUnits);
        if(tempSrVendorTypeList.isEmpty()){
            supplierTypeResponse.setMessage("No records found");
        }
        else{
            supplierTypeResponse.setSrVendorTypeList(tempSrVendorTypeList);
        }
        return supplierTypeResponse;
    }
    
    public CodeUpdateResponseDTO createSupplierType(CodeCreateRequestDTO request){
        SrVendorType srVendorType =  new SrVendorType();
        srVendorType.setBusinessUnit(request.getBusinessUnit());
        srVendorType.setRStatus("A");
        srVendorType.setVendorType(request.getCode());
        srVendorType.setVendorTypeDesc(request.getDescription());
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        boolean isSuccess = processCapabilityDAO.createOrUpdateSupplierType(srVendorType);
        if(isSuccess){
            response.setIsSuccess(isSuccess);
        }
        else{
            response.setMessage("Update was unsuccessful");
        }
        return response;
    }
    
    public CodeUpdateResponseDTO updateSupplierType(CodeUpdateRequestDTO request){
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        List<String> businessUnits = getBusinessUnitsList(request.getBusinessUnit());
        SrVendorType srVendorTypeObj = processCapabilityDAO.getSupplierType(request.getBusinessUnit(), businessUnits);
        
        if(request.isDoDeleteCode()){
            srVendorTypeObj.setRStatus("I");
        }else{
            if(request.isIsDescriptionChanged()){
                srVendorTypeObj.setVendorTypeDesc(request.getDescription());
            } 
        }
        boolean isSuccess = processCapabilityDAO.createOrUpdateSupplierType(srVendorTypeObj);
        if(isSuccess){
            response.setIsSuccess(isSuccess);
        }
        else{
            response.setMessage("Update was unsuccessful");
        }
        return response;
    }
    
    
}
