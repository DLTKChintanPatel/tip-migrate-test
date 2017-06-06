/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ReceivingCommodityDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPartDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalClassDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSurveyDAO;
import com.tiptech.tipqadatamodel.dao.SrQICCodesDAO;
import com.tiptech.tipqadatamodel.dao.SupplierProcessCapabilityDAO;
import com.tiptech.tipqadatamodel.dao.SupplierStatusCodesDAO;
import com.tiptech.tipqadatamodel.dao.SupplierTypeDAO;
import com.tiptech.tipqadatamodel.domain.GAppClass;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.SrPCodeStatus;
import com.tiptech.tipqadatamodel.domain.SrQICCodes;
import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.domain.SrVendorType;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CapabilityCodesListResponseDTO;
import com.tiptech.tipqaservices.dto.CodeCreateRequestDTO;
import com.tiptech.tipqaservices.dto.CodeRequestDTO;
import com.tiptech.tipqaservices.dto.CodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusCodesListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusCreateRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICCodeListingResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierTypeListingResponseDTO;
import com.tiptech.tipqaservices.dto.SurveyApprovalListingResponseDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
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
    
    @Autowired
    private SupplierTypeDAO supplierTypeDAO;
    
    @Autowired
    private GVendorDAO gVendorDAO;
    
    @Autowired
    private GApprovalClassDAO gApprovalClassDAO;
    
    @Autowired
    private GVendorSurveyDAO gVendorSurveyDAO;
    
    @Autowired
    private SrQICCodesDAO srQICCodesDAO;
    
    @Autowired
    private SupplierStatusCodesDAO supplierStatusCodesDAO;
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    SupplierPartDAO supplierPartDAO;
    
    @Autowired
    ReceivingCommodityDAO receivingCommodityDAO;
    
    @Autowired
    AuditDAO auditDAO;
    
    public CapabilityCodesListResponseDTO getCapabilities(CodeRequestDTO request){
        CapabilityCodesListResponseDTO responseDTO = new CapabilityCodesListResponseDTO();
        List<SrPCodeStatus> capabilities = new ArrayList<>();
        List<String> businessUnits = getBusinessUnitsList(request.getBusinessUnit());
        capabilities = processCapabilityDAO.getCapabilityCodesList(businessUnits);
        responseDTO.setCapabilityCodes(capabilities);
        return responseDTO;
    }

    public CodeUpdateResponseDTO createCapabilityCode(CodeCreateRequestDTO request) throws SQLException{
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        
        /*If current BU is MBU then check code usage in MBU as well as all CBU. 
          If current BU is CBU then check code usage in CBU and its MBU*/
        List<String> businessUnitList = getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        
        Boolean isAlreadyExist = processCapabilityDAO.isCapabilityCodeExists(request.getCode(), businessUnitList);
        SrPCodeStatus capabilityCode = new SrPCodeStatus();
        if(!isAlreadyExist){
            capabilityCode.setStatusCode(request.getCode()); 
            capabilityCode.setStatusDesc(request.getDescription());
            capabilityCode.setRStatus("A"); 
            capabilityCode.setBusinessUnit(request.getBusinessUnit());
            capabilityCode.setRevisedBy(request.getLoginId()); 
            capabilityCode.setDateRevised(dateUtils.getCurrentDBDate());
        }else{
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("Duplicate capability code already exists in the database.");
            return response;
        }
        boolean isSuccess = processCapabilityDAO.createOrUpdateCapabilityCode(capabilityCode);
        response.setIsSuccess(isSuccess);
        return response;
    }
    
    public CodeUpdateResponseDTO updateCapabilityCode(CodeUpdateRequestDTO request) throws SQLException{
        List<String> businessUnits = getBusinessUnitsList(request.getBusinessUnit());
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        SrPCodeStatus capabilityCode = processCapabilityDAO.getCapabilityCode(request.getCode(), businessUnits);
        
                
        /* If current BU is MBU then check code usage in MBU as well as all CBU. 
        If current BU is CBU then check code usage in CBU and its MBU*/
        List<String> childBusinessUnits = getChildrenOrParentBusinessUnits(request.getBusinessUnit());
                
        if(request.isDoDeleteCode()){
            if(!processCapabilityDAO.isCapabilityCodeUsed(request.getCode(), childBusinessUnits)){
                capabilityCode.setRStatus("I");
            }else{
                response.setIsSuccess(false);
                response.setMessage("Capability code is being used. You can not delete it.");
                return response;
            }
        }else{
            if(request.isIsDescriptionChanged()){
                capabilityCode.setStatusDesc(request.getDescription());
            } 
        }
        capabilityCode.setRevisedBy(request.getLoginId());
        capabilityCode.setDateRevised(dateUtils.getCurrentDBDate()); 
        boolean isSuccess = processCapabilityDAO.createOrUpdateCapabilityCode(capabilityCode);
        response.setIsSuccess(isSuccess);
        return response;
    }
    
    
    public List<String> getBusinessUnitsList(String businessUnit){
        
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        List<String> businessUnitsList = new ArrayList<>();
        businessUnitsList.add(businessUnit);
        businessUnitsList.add(gBusinessUnit.getParentBu());
        
        return businessUnitsList;
    }
    
    /* If current BU is MBU then return MBU as well as all CBU. If current BU is CBU then return CBU and its MBU*/
    public List<String> getChildrenOrParentBusinessUnits(String businessUnit){    
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        List<String> businessUnitList = new ArrayList<>();
        if(gBusinessUnit.getParentBu() != null){
            if (gBusinessUnit.getBusinessUnit().compareTo(gBusinessUnit.getParentBu())==0){
                List<GBusinessUnit> childBusinessUnits = businessUnitDAO.getGBusinessUnitChildren(gBusinessUnit.getParentBu());
                for (GBusinessUnit bu : childBusinessUnits){
                    businessUnitList.add(bu.getBusinessUnit());
                }  
            } else {
                businessUnitList.add(gBusinessUnit.getBusinessUnit());
                businessUnitList.add(gBusinessUnit.getParentBu());
            }
        } else {
            businessUnitList.add(gBusinessUnit.getBusinessUnit());            
        }
        return businessUnitList;
    }   

    public SupplierTypeListingResponseDTO getSupplierTypes(CodeRequestDTO request){
        SupplierTypeListingResponseDTO supplierTypeResponse = new SupplierTypeListingResponseDTO();
        List<SrVendorType> tempSrVendorTypeList = new ArrayList<>();
        List<String> businessUnits = getBusinessUnitsList(request.getBusinessUnit());
        tempSrVendorTypeList = supplierTypeDAO.getSupplierTypes(businessUnits);
        if(tempSrVendorTypeList.isEmpty()){
            supplierTypeResponse.setMessage("No records found");
        }
        else{
            supplierTypeResponse.setSrVendorTypeList(tempSrVendorTypeList);
        }
        return supplierTypeResponse;
    }
    
    public CodeUpdateResponseDTO createSupplierType(CodeCreateRequestDTO request) throws SQLException{
        SrVendorType srVendorType =  new SrVendorType();
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        /*If current BU is MBU then check code usage in MBU as well as all CBU. 
          If current BU is CBU then check code usage in CBU and its MBU*/
        List<String> businessUnitList = getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        
        Boolean isAlreadyExist = supplierTypeDAO.isSupplierTypeExists(businessUnitList, request.getCode());
        
        if(!isAlreadyExist){
            srVendorType.setBusinessUnit(request.getBusinessUnit());
            srVendorType.setRStatus("A");
            srVendorType.setVendorType(request.getCode());
            srVendorType.setVendorTypeDesc(request.getDescription());
            srVendorType.setRevisedBy(request.getLoginId());
        }
        else{
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("Duplicate Supplier Type already exists in the database.");
            return response;
        }
        boolean isSuccess = supplierTypeDAO.createOrUpdateSupplierType(srVendorType);
        if(isSuccess){
            response.setIsSuccess(isSuccess);
        }
        else{
            response.setMessage("Update was unsuccessful");
        }
        return response;
    }
    
    public CodeUpdateResponseDTO updateSupplierType(CodeUpdateRequestDTO request) throws SQLException{
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        List<String> businessUnits = getBusinessUnitsList(request.getBusinessUnit());
        SrVendorType srVendorTypeObj = supplierTypeDAO.getSupplierType(request.getCode(), businessUnits);
        srVendorTypeObj.setRevisedBy(request.getLoginId());
        
        /* If current BU is Master BU check code usage in MBU as well as CBU, else just check in CBU*/
        List<String> childBusinessUnits = getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        
        if(request.isDoDeleteCode()){
            if(!gVendorDAO.isSupplierTypeUsed(request.getCode(), childBusinessUnits)){
                srVendorTypeObj.setRStatus("I");
            }else{
                response.setIsSuccess(false);
                response.setMessage("Supplier Type is being used. You can not delete it.");
                return response;
            }
        }else{
            if(request.isIsDescriptionChanged()){
                srVendorTypeObj.setVendorTypeDesc(request.getDescription());
            } 
        }
        boolean isSuccess = supplierTypeDAO.createOrUpdateSupplierType(srVendorTypeObj);
        if(isSuccess){
            response.setIsSuccess(isSuccess);
        }
        else{
            response.setMessage("Update was unsuccessful");
        }
        return response;
    }
    
    public SurveyApprovalListingResponseDTO getSurveyApprovalClasses(CodeRequestDTO request){
        SurveyApprovalListingResponseDTO surveyApprovalResponse = new SurveyApprovalListingResponseDTO();
        List<GAppClass> tempGAppClassList = new ArrayList<>();
        List<String> businessUnits = getBusinessUnitsList(request.getBusinessUnit());
        tempGAppClassList = gApprovalClassDAO.getSurveyApprovalClasses(businessUnits);
        if(tempGAppClassList.isEmpty()){
            surveyApprovalResponse.setMessage("No records found");
        }
        else{
            surveyApprovalResponse.setgAppClass(tempGAppClassList);
        }
        return surveyApprovalResponse;
    }
    
    public CodeUpdateResponseDTO createSurveyApprovalClass(CodeCreateRequestDTO request) throws SQLException{
        GAppClass gAppClass =  new GAppClass();
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        List<String> businessUnitList = getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        
        Boolean isAlreadyExist = gApprovalClassDAO.isSurveyApprovalClassExists(businessUnitList, request.getCode());
        
        if(!isAlreadyExist){
            gAppClass.setBusinessUnit(request.getBusinessUnit());
            gAppClass.setRStatus("A");
            gAppClass.setAppClass(request.getCode());
            gAppClass.setAppDescription(request.getDescription());
            gAppClass.setRevisedBy(request.getLoginId());
        }
        else{
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("Duplicate suervey approval class code already exists in the database.");
            return response;
        }
        boolean isSuccess = gApprovalClassDAO.createOrUpdateSurveyApprovalClass(gAppClass);
        if(isSuccess){
            response.setIsSuccess(isSuccess);
        }
        else{
            response.setMessage("Update was unsuccessful");
        }
        return response;
    }
    
    public CodeUpdateResponseDTO updateSurveyApprovalClass(CodeUpdateRequestDTO request) throws SQLException{
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        List<String> businessUnits = getBusinessUnitsList(request.getBusinessUnit());
        GAppClass gAppClass = gApprovalClassDAO.getSurveyApprovalClass(request.getCode(), businessUnits);
        gAppClass.setRevisedBy(request.getLoginId());
        /* If current BU is Master BU check code usage in MBU as well as CBU, else just check in CBU*/
        List<String> childBusinessUnits = getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        
        if(request.isDoDeleteCode()){
            if(!gVendorSurveyDAO.isSurveyApprovalClassUsed(request.getCode(), childBusinessUnits)){
                gAppClass.setRStatus("I");
            }else{
                response.setIsSuccess(false);
                response.setMessage("Survey Approval Class code is being used. You can not delete it.");
                return response;
            }
        }else{
            if(request.isIsDescriptionChanged()){
                gAppClass.setAppDescription(request.getDescription());
            } 
        }
        boolean isSuccess = gApprovalClassDAO.createOrUpdateSurveyApprovalClass(gAppClass);
        if(isSuccess){
            response.setIsSuccess(isSuccess);
        }
        else{
            response.setMessage("Update was unsuccessful");
        }
        return response;
    }
    
    
    public SrQICCodeListingResponseDTO getSrQICCodeList(CodeRequestDTO request){
        SrQICCodeListingResponseDTO srQICCodeListResponse = new SrQICCodeListingResponseDTO();
        List<SrQICCodes> tempSrQICCodesList = new ArrayList<>();
        List<String> businessUnits = getBusinessUnitsList(request.getBusinessUnit());
        tempSrQICCodesList = srQICCodesDAO.getSrQICCodesList(businessUnits);
        if(tempSrQICCodesList.isEmpty()){
            srQICCodeListResponse.setMessage("No records found");
        }
        else{
            srQICCodeListResponse.setSrQICCodeList(tempSrQICCodesList);
        }
        return srQICCodeListResponse;
    }
    
    public CodeUpdateResponseDTO createSrQICCode(CodeCreateRequestDTO request) throws SQLException{
        SrQICCodes srQICCodes =  new SrQICCodes();
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        List<String> businessUnitList = getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        
        Boolean isAlreadyExist = srQICCodesDAO.isSrQICCodeExists(businessUnitList, request.getCode());
        
        if(!isAlreadyExist){
            srQICCodes.setBusinessUnit(request.getBusinessUnit());
            srQICCodes.setrStatus("A");
            srQICCodes.setQicCode(request.getCode());
            srQICCodes.setQicDesc(request.getDescription());
            srQICCodes.setRevisedBy(request.getLoginId());
        }
        else{
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("Duplicate QIC Code already exists in the database.");
            return response;
        }
        boolean isSuccess = srQICCodesDAO.createOrUpdateSrQICCode(srQICCodes);
        if(isSuccess){
            response.setIsSuccess(isSuccess);
        }
        else{
            response.setMessage("Update was unsuccessful");
        }
        return response;
    }
    
    public CodeUpdateResponseDTO updateSrQICCode(CodeUpdateRequestDTO request) throws SQLException{
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        List<String> businessUnits = getBusinessUnitsList(request.getBusinessUnit());
        SrQICCodes srQICCode = srQICCodesDAO.getSrQICCode(request.getCode(), businessUnits);
        srQICCode.setRevisedBy(request.getLoginId());
        /* If current BU is Master BU check code usage in MBU as well as CBU, else just check in CBU*/
        List<String> childBusinessUnits = getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        
        if(request.isDoDeleteCode()){
            if(!gVendorSurveyDAO.isSurveyApprovalClassUsed(request.getCode(), childBusinessUnits)){
                srQICCode.setrStatus("I");
            }else{
                response.setIsSuccess(false);
                response.setMessage("QIC code is being used. You can not delete it.");
                return response;
            }
        }else{
            if(request.isIsDescriptionChanged()){
                srQICCode.setQicDesc(request.getDescription());
            } 
        }
        boolean isSuccess = srQICCodesDAO.createOrUpdateSrQICCode(srQICCode);
        if(isSuccess){
            response.setIsSuccess(isSuccess);
        }
        else{
            response.setMessage("Update was unsuccessful");
        }
        return response;
    }

	 public SupplierStatusCodesListResponseDTO getSupplierStatusList(CodeRequestDTO request){
        SupplierStatusCodesListResponseDTO responseDTO = new SupplierStatusCodesListResponseDTO();
        List<SrValidStatus> supplierStatus = new ArrayList<>();
        List<String> businessUnits = getBusinessUnitsList(request.getBusinessUnit());
        supplierStatus = supplierStatusCodesDAO.getSupplierStatusCodesList(businessUnits);
        responseDTO.setSupplierStatusCodes(supplierStatus);
        return responseDTO;

    }

    public CodeUpdateResponseDTO createSupplierStatusCode(SupplierStatusCreateRequestDTO request) throws SQLException{
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        
        /*If current BU is MBU then check code usage in MBU as well as all CBU. 
          If current BU is CBU then check code usage in CBU and its MBU*/
        List<String> businessUnitList = getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        
        Boolean isAlreadyExist = supplierStatusCodesDAO.isSupplierStatusCodeExists(request.getSupplierStatus(), businessUnitList);
        SrValidStatus supplierStatusCode = new SrValidStatus();
        if(!isAlreadyExist){
            supplierStatusCode.setStatusCode(request.getStatusCode());
            supplierStatusCode.setSupplierStatus(request.getSupplierStatus()); 
            supplierStatusCode.setStatusDesc(request.getStatusDesc());
            supplierStatusCode.setRStatus("A"); 
            supplierStatusCode.setTipDefault("F");
            supplierStatusCode.setRevisedBy(request.getLoginId());
            Date currentDBDate = dateUtils.getCurrentDBDate();
            supplierStatusCode.setDateRevised(currentDBDate); 
            supplierStatusCode.setAppliesToSupplier(request.getAppliesToSupplier());
            supplierStatusCode.setAppliesToPart(request.getAppliesToPart());
            supplierStatusCode.setAppliesToCommodity(request.getAppliesToCommodity());
            supplierStatusCode.setBusinessUnit(request.getBusinessUnit());
        }else{
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("Duplicate supplier status code already exists in the database.");
            return response;
        }
        boolean isSuccess = supplierStatusCodesDAO.createOrUpdateSupplierStatusCode(supplierStatusCode);
        response.setIsSuccess(isSuccess);
        return response;
    }
    
    public CodeUpdateResponseDTO updateSupplierStatusCode(SupplierStatusCodeUpdateRequestDTO request) throws SQLException{
        List<String> businessUnits = getBusinessUnitsList(request.getBusinessUnit());
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        SrValidStatus statusCode = supplierStatusCodesDAO.getSupplierStatusCode(request.getSupplierStatus(), businessUnits);
        
        /*If current BU is MBU then check code usage in MBU as well as all CBU. 
          If current BU is CBU then check code usage in CBU and its MBU*/
        List<String> childBusinessUnits = getChildrenOrParentBusinessUnits(request.getBusinessUnit());
                
        if(request.isIsCodeDeleting()){
            if(supplierPartDAO.getSupplierPartNumberStatus(request.getSupplierStatus(), childBusinessUnits).isEmpty() && 
               receivingCommodityDAO.getSupplierPartNumberStatus(request.getSupplierStatus(), childBusinessUnits).isEmpty() &&
               auditDAO.getAmType(request.getSupplierStatus(), childBusinessUnits).isEmpty() &&
               !gVendorDAO.isSupplierStatusUsed(request.getSupplierStatus(), childBusinessUnits)){
                
                statusCode.setRStatus("I");
                
            }else{
                response.setIsSuccess(false);
                response.setMessage("Supplier Status code is being used. You can not delete it.");
                return response;
            }
        }else{
            if(request.isIsDescriptionUpdating()){
                statusCode.setStatusDesc(request.getStatusDesc());
            } 
            if(request.isIsAppliesToSupplierUpdating()){
                statusCode.setAppliesToSupplier(request.getAppliesToSupplier());
            } 
            if(request.isIsAppliesToPartUpdating()){
                statusCode.setAppliesToPart(request.getAppliesToPart());
            } 
            if(request.isIsAppliesToCommodityUpdating()){
                statusCode.setAppliesToCommodity(request.getAppliesToCommodity());
            } 
        }
        statusCode.setRevisedBy(request.getLoginId());
        statusCode.setDateRevised(dateUtils.getCurrentDBDate());
        boolean isSuccess = supplierStatusCodesDAO.createOrUpdateSupplierStatusCode(statusCode);
        response.setIsSuccess(isSuccess);
        return response;
    }
    
}
