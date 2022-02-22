// LINT_TAG 158E4991F9C34A481115B67D573A5CE9211D33572A19A4D7B721ADAC583B5D34
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;


import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalClassDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSurveyDAO;
import com.tiptech.tipqadatamodel.dao.ReceivingCommodityDAO;
import com.tiptech.tipqadatamodel.dao.SrQICCodesDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPartDAO;
import com.tiptech.tipqadatamodel.dao.SupplierProcessCapabilityDAO;
import com.tiptech.tipqadatamodel.dao.SupplierStatusCodesDAO;
import com.tiptech.tipqadatamodel.dao.SupplierTypeDAO;
import com.tiptech.tipqadatamodel.domain.GAppClass;
import com.tiptech.tipqadatamodel.domain.SrPCodeStatus;
import com.tiptech.tipqadatamodel.domain.SrQICCodes;
import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.domain.SrVendorType;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.CapabilityCodesListResponseDTO;
import com.tiptech.tipqaservices.dto.CodeCreateRequestDTO;
import com.tiptech.tipqaservices.dto.CodeRequestDTO;
import com.tiptech.tipqaservices.dto.CodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SrQICCodeListingResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusCodesListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusCreateRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierTypeListingResponseDTO;
import com.tiptech.tipqaservices.dto.SurveyApprovalListingResponseDTO;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

//import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
//import com.tiptech.tipqaservices.service.BusinessUnitService;

@Service(value = "ConfigurationService")
@Scope("singleton")
public class ConfigurationService {

    @Autowired
    private BusinessUnitService businessUnitService;
    
//    @Autowired
//    private BusinessUnitDAO businessUnitDAO;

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
    
    @Autowired
    UserInfo userInfo;

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Autowired
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

    public CapabilityCodesListResponseDTO getCapabilities(CodeRequestDTO request) {
        CapabilityCodesListResponseDTO responseDTO = new CapabilityCodesListResponseDTO();
        List<SrPCodeStatus> capabilities = new ArrayList<>();
        List<String> businessUnits = new ArrayList<String>();
        if(request.getAllowQueryLbuCodeMaint() != null && request.getAllowQueryLbuCodeMaint().compareTo("T") == 0){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        }else{
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        capabilities = processCapabilityDAO.getCapabilityCodesList(businessUnits, "A");
        responseDTO.setCapabilityCodes(capabilities);
        return responseDTO;
    }

    public CodeUpdateResponseDTO createCapabilityCode(CodeCreateRequestDTO request) throws Exception {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                SrPCodeStatus.class,
                "statusCode",
                request.getCode(),
                request.getBusinessUnit(),
                true,
                false
        );
        if (!isNullorEmpty(duplicateMessage)) {
            response.setMessage(duplicateMessage);
            return response;
        }
        SrPCodeStatus capabilityCode = new SrPCodeStatus();
        capabilityCode.setStatusCode(request.getCode());
        capabilityCode.setStatusDesc(request.getDescription());
        capabilityCode.setRStatus("A");
        capabilityCode.setBusinessUnit(request.getBusinessUnit());
        capabilityCode.setRevisedBy(userInfo.getLoginId());
        capabilityCode.setDateRevised(dateUtils.getCurrentUTCDate());
        boolean isSuccess = processCapabilityDAO.createOrUpdateCapabilityCode(capabilityCode);
        response.setIsSuccess(isSuccess);
        if(isSuccess){
            response.setSrpCodeStatus(processCapabilityDAO.getCapabilityCode(capabilityCode.getStatusCode(), capabilityCode.getBusinessUnit()));
        }
        return response;
    }

    public CodeUpdateResponseDTO reactivateCapabilityCode(CodeUpdateRequestDTO request) throws Exception {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        if (request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    SrPCodeStatus.class,
                    "statusCode",
                    request.getCode(),
                    request.getBusinessUnit(),
                    false,
                    request.isReactivating()
            );
            if (!isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        SrPCodeStatus capabilityCode = processCapabilityDAO.getCapabilityCode(request.getCode(), request.getBusinessUnit());
        if (capabilityCode != null) {
            capabilityCode.setRStatus("A");
            capabilityCode.setRevisedBy(userInfo.getLoginId());
            capabilityCode.setDateRevised(dateUtils.getCurrentUTCDate());
            boolean isSuccess = processCapabilityDAO.createOrUpdateCapabilityCode(capabilityCode);
            response.setIsSuccess(isSuccess);
            response.setSrpCodeStatus(capabilityCode);
        } else {
            response.setIsSuccess(false);
            response.setMessage("CAPABILITY_CODE_NOT_FOUND");
        }
        return response;
    }

    public CodeUpdateResponseDTO updateCapabilityCode(CodeUpdateRequestDTO request) throws SQLException {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        SrPCodeStatus capabilityCode = processCapabilityDAO.getCapabilityCode(request.getCode(), request.getBusinessUnit());

        /* If current BU is MBU then check code usage in MBU as well as all CBU. 
        If current BU is CBU then check code usage in CBU and its MBU*/
        List<String> childBusinessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

        if (request.isDoDeleteCode()) {
            if (!processCapabilityDAO.isCapabilityCodeUsed(request.getCode(), childBusinessUnits)) {
                capabilityCode.setRStatus("I");
            } else {
                response.setIsSuccess(false);
                response.setMessage("CAPABILITY_CODE_BEING_USED");
                return response;
            }
        } else {
            if (request.isIsDescriptionChanged()) {
                capabilityCode.setStatusDesc(request.getDescription());
            }
        }
        capabilityCode.setRevisedBy(userInfo.getLoginId());
        capabilityCode.setDateRevised(dateUtils.getCurrentUTCDate());
        boolean isSuccess = processCapabilityDAO.createOrUpdateCapabilityCode(capabilityCode);
        response.setIsSuccess(isSuccess);
        if(isSuccess && !request.isDoDeleteCode()){
            response.setSrpCodeStatus(processCapabilityDAO.getCapabilityCode(capabilityCode.getStatusCode(), capabilityCode.getBusinessUnit()));
        }
        return response;
    }

    public SupplierTypeListingResponseDTO getSupplierTypes(CodeRequestDTO request) {
        SupplierTypeListingResponseDTO supplierTypeResponse = new SupplierTypeListingResponseDTO();
        List<SrVendorType> tempSrVendorTypeList = new ArrayList<>();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        tempSrVendorTypeList = supplierTypeDAO.getSupplierTypes(businessUnits, request.getRStatus(), request.getCode(), request.getCodeDesc());
        supplierTypeResponse.setSrVendorTypeList(tempSrVendorTypeList);

        return supplierTypeResponse;
    }

    public CodeUpdateResponseDTO createSupplierType(CodeCreateRequestDTO request) throws Exception {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                SrVendorType.class,
                "vendorType",
                request.getCode(),
                request.getBusinessUnit(),
                true,
                false
        );
        if (!isNullorEmpty(duplicateMessage)) {
            response.setMessage(duplicateMessage);
            return response;
        }
        SrVendorType srVendorType = new SrVendorType();
        srVendorType.setBusinessUnit(request.getBusinessUnit());
        srVendorType.setRStatus("A");
        srVendorType.setVendorType(request.getCode());
        srVendorType.setVendorTypeDesc(request.getDescription());
        srVendorType.setRevisedBy( userInfo.getLoginId() );
        srVendorType.setDateRevised(dateUtils.getCurrentUTCDate());
        boolean isSuccess = supplierTypeDAO.createOrUpdateSupplierType(srVendorType);
        if (isSuccess) {
            response.setIsSuccess(isSuccess);
            response.setSrVendorType(supplierTypeDAO.getSupplierType(srVendorType.getVendorType(), srVendorType.getBusinessUnit()));
        } else {
            response.setMessage("Update was unsuccessful");
        }
        return response;
    }

    public CodeUpdateResponseDTO updateSupplierType(CodeUpdateRequestDTO request) throws SQLException {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        SrVendorType srVendorTypeObj = supplierTypeDAO.getSupplierType(request.getCode(), request.getBusinessUnit());
        
        /* If current BU is Master BU check code usage in MBU as well as CBU, else just check in CBU*/
        List<String> childBusinessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());

        if (request.isDoDeleteCode()) {
            if (!gVendorDAO.isSupplierTypeUsed(request.getCode(), childBusinessUnits)) {
                srVendorTypeObj.setRStatus("I");
            } else {
                response.setIsSuccess(false);
                response.setMessage("SUPPLIER_IS_BEING_USED");
                return response;
            }
        } else {
            if (request.isIsDescriptionChanged()) {
                srVendorTypeObj.setVendorTypeDesc(request.getDescription());
            }
        }
        srVendorTypeObj.setRevisedBy( userInfo.getLoginId() );
        srVendorTypeObj.setDateRevised(dateUtils.getCurrentUTCDate());
        
        boolean isSuccess = supplierTypeDAO.createOrUpdateSupplierType(srVendorTypeObj);
        if (isSuccess) {
            response.setIsSuccess(isSuccess);
            response.setSrVendorType(supplierTypeDAO.getSupplierType(srVendorTypeObj.getVendorType(), srVendorTypeObj.getBusinessUnit()));
        } else {
            response.setMessage("Update was unsuccessful");
        }
        return response;
    }

    public CodeUpdateResponseDTO reactivateSupplierType(CodeUpdateRequestDTO request) throws Exception {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        if (request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    SrVendorType.class,
                    "vendorType",
                    request.getCode(),
                    request.getBusinessUnit(),
                    false,
                    request.isReactivating()
            );
            if (!isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        SrVendorType supplierType = supplierTypeDAO.getSupplierType(request.getCode(), request.getBusinessUnit());
        if (supplierType != null) {
            supplierType.setRStatus("A");
            supplierType.setRevisedBy(userInfo.getLoginId());
            supplierType.setDateRevised(dateUtils.getCurrentUTCDate());
            boolean isSuccess = supplierTypeDAO.createOrUpdateSupplierType(supplierType);
            response.setIsSuccess(isSuccess);
            response.setSrVendorType(supplierType);
        } else {
            response.setIsSuccess(false);
            response.setMessage("SURVEY_NOT_FOUND");
        }
        return response;
    }

    public SurveyApprovalListingResponseDTO getSurveyApprovalClasses(CodeRequestDTO request) {
        SurveyApprovalListingResponseDTO surveyApprovalResponse = new SurveyApprovalListingResponseDTO();
        List<GAppClass> tempGAppClassList = new ArrayList<>();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        tempGAppClassList = gApprovalClassDAO.getSurveyApprovalClasses(businessUnits, request.getRStatus(), request.getCode(), request.getCodeDesc());
        surveyApprovalResponse.setgAppClass(tempGAppClassList);

        return surveyApprovalResponse;
    }

    public CodeUpdateResponseDTO createSurveyApprovalClass(CodeCreateRequestDTO request) throws Exception {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                GAppClass.class,
                "appClass",
                request.getCode(),
                request.getBusinessUnit(),
                true,
                false
        );
        if (!isNullorEmpty(duplicateMessage)) {
            response.setMessage(duplicateMessage);
            return response;
        }
        GAppClass gAppClass = new GAppClass();
        gAppClass.setBusinessUnit(request.getBusinessUnit());
        gAppClass.setRStatus("A");
        gAppClass.setAppClass(request.getCode());
        gAppClass.setAppDescription(request.getDescription());
        gAppClass.setRevisedBy(userInfo.getLoginId());
        gAppClass.setDateRevised(dateUtils.getCurrentUTCDate());
        boolean isSuccess = gApprovalClassDAO.createOrUpdateSurveyApprovalClass(gAppClass);
        if (isSuccess) {
            response.setIsSuccess(isSuccess);
            response.setgAppClass(codeMaintenanceUtilDAO.querySingleCode(GAppClass.class, "appClass", gAppClass.getAppClass(), gAppClass.getBusinessUnit()));
        } else {
            response.setMessage("Update was unsuccessful");
        }
        return response;
    }

    public CodeUpdateResponseDTO reactivateSurveyApprovalClass(CodeUpdateRequestDTO request) throws Exception {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        if (request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GAppClass.class,
                    "appClass",
                    request.getCode(),
                    request.getBusinessUnit(),
                    false,
                    request.isReactivating()
            );
            if (!isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        GAppClass surveyClass = gApprovalClassDAO.getSurveyApprovalClass(request.getCode(), request.getBusinessUnit());
        if (surveyClass != null) {
            surveyClass.setRStatus("A");
            surveyClass.setRevisedBy(userInfo.getLoginId());
            surveyClass.setDateRevised(dateUtils.getCurrentUTCDate());
            gApprovalClassDAO.createOrUpdateSurveyApprovalClass(surveyClass);
        } else {
            response.setIsSuccess(false);
            response.setMessage("SURVEY_NOT_FOUND");
        }
        return response;
    }

    public CodeUpdateResponseDTO updateSurveyApprovalClass(CodeUpdateRequestDTO request) throws SQLException {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        GAppClass gAppClass = gApprovalClassDAO.getSurveyApprovalClass(request.getCode(), request.getBusinessUnit());
        /* If current BU is Master BU check code usage in MBU as well as CBU, else just check in CBU*/
        List<String> childBusinessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());

        if (request.isDoDeleteCode()) {
            if (!gVendorSurveyDAO.isSurveyApprovalClassUsed(request.getCode(), childBusinessUnits)) {
                gAppClass.setRStatus("I");
            } else {
                response.setIsSuccess(false);
                response.setMessage("SURVEY_IS_IN_USE");
                return response;
            }
        } else {
            if (request.isIsDescriptionChanged()) {
                gAppClass.setAppDescription(request.getDescription());
            }
        }
        gAppClass.setRevisedBy(userInfo.getLoginId());
        gAppClass.setDateRevised(dateUtils.getCurrentUTCDate());
        
        boolean isSuccess = gApprovalClassDAO.createOrUpdateSurveyApprovalClass(gAppClass);
        if (isSuccess) {
            response.setIsSuccess(isSuccess);
            response.setgAppClass(gApprovalClassDAO.getSurveyApprovalClass(gAppClass.getAppClass(), gAppClass.getBusinessUnit()));
        } else {
            response.setMessage("Update was unsuccessful");
        }
        return response;
    }

    public SrQICCodeListingResponseDTO getSrQICCodeList(CodeRequestDTO request) {
        SrQICCodeListingResponseDTO srQICCodeListResponse = new SrQICCodeListingResponseDTO();
        List<SrQICCodes> tempSrQICCodesList = new ArrayList<>();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        tempSrQICCodesList = srQICCodesDAO.getSrQICCodesList(businessUnits, request.getRStatus(), request.getCode(), request.getCodeDesc());
        srQICCodeListResponse.setSrQICCodeList(tempSrQICCodesList);

        return srQICCodeListResponse;
    }

    public CodeUpdateResponseDTO createSrQICCode(CodeCreateRequestDTO request) throws Exception {
        
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                SrQICCodes.class,
                "qicCode",
                request.getCode(),
                request.getBusinessUnit(),
                true,
                false
        );
        if (!isNullorEmpty(duplicateMessage)) {
            response.setMessage(duplicateMessage);
            return response;
        }
        SrQICCodes srQICCodes = new SrQICCodes();
        srQICCodes.setBusinessUnit(request.getBusinessUnit());
        srQICCodes.setRStatus("A");
        srQICCodes.setQicCode(request.getCode());
        // TWJ- 3353 - If description null then copy code to desc.
        srQICCodes.setQicDesc(!isNullorEmpty(request.getDescription()) ? request.getDescription() : request.getCode());
        srQICCodes.setRevisedBy(userInfo.getLoginId());
        srQICCodes.setDateRevised(dateUtils.getCurrentUTCDate());
        boolean isSuccess = srQICCodesDAO.createOrUpdateSrQICCode(srQICCodes);
        if (isSuccess) {
            response.setIsSuccess(isSuccess);
            response.setSrQICCodes(srQICCodesDAO.getSrQICCode(srQICCodes.getQicCode(), srQICCodes.getBusinessUnit()));
        } else {
            response.setMessage("Update was unsuccessful");
        }
        return response;
    }

    public CodeUpdateResponseDTO reactivateSrQICCode(CodeUpdateRequestDTO request) throws Exception {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        if (request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    SrQICCodes.class,
                    "qicCode",
                    request.getCode(),
                    request.getBusinessUnit(),
                    false,
                    request.isReactivating()
            );
            if (!isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        SrQICCodes QICCode = srQICCodesDAO.getSrQICCode(request.getCode(), request.getBusinessUnit());
        if (QICCode != null) {
            QICCode.setRStatus("A");
            QICCode.setRevisedBy(userInfo.getLoginId());
            QICCode.setDateRevised(dateUtils.getCurrentUTCDate());
            boolean isSuccess = srQICCodesDAO.createOrUpdateSrQICCode(QICCode);
            response.setIsSuccess(isSuccess);
            response.setSrQICCodes(QICCode);
        } else {
            response.setIsSuccess(false);
            response.setMessage("QIC_NOT_FOUND");
        }
        return response;
    }

    public CodeUpdateResponseDTO updateSrQICCode(CodeUpdateRequestDTO request) throws SQLException {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        SrQICCodes srQICCode = srQICCodesDAO.getSrQICCode(request.getCode(), request.getBusinessUnit());
        if ( srQICCode == null ) {
            response.setIsSuccess(false);
            response.setMessage("QIC_NOT_FOUND_FOR_RELATION");
            return response;
        }
        /* If current BU is Master BU check code usage in MBU as well as CBU, else just check in CBU*/
        List<String> childBusinessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());

        if (request.isDoDeleteCode()) {
            if (!srQICCodesDAO.isQICCodeUsedBySupplier(request.getCode(), childBusinessUnits)) {
                if (!srQICCodesDAO.isQICCodeUsedBySrCategory(request.getCode(), childBusinessUnits)) {
                    srQICCode.setRStatus("I");
                } else {
                    response.setIsSuccess(false);
                    response.setMessage("QIC_IS_USED_BY_SR");
                    return response;
                }
            } else {
                response.setIsSuccess(false);
                response.setMessage("QIC_IS_USED_BY_SUPPLIER");
                return response;
            }
        } else {
            if (request.isIsDescriptionChanged()) {
                srQICCode.setQicDesc(request.getDescription());
            }
        }
        srQICCode.setRevisedBy(userInfo.getLoginId());
        srQICCode.setDateRevised(dateUtils.getCurrentUTCDate());
                
        boolean isSuccess = srQICCodesDAO.createOrUpdateSrQICCode(srQICCode);
        if (isSuccess) {
            response.setIsSuccess(isSuccess);
            response.setSrQICCodes(srQICCodesDAO.getSrQICCode(srQICCode.getQicCode(), srQICCode.getBusinessUnit()));
        } else {
            response.setMessage("Update was unsuccessful");
        }
        return response;
    }

    public SupplierStatusCodesListResponseDTO getSupplierStatusList(CodeRequestDTO request) {
        SupplierStatusCodesListResponseDTO responseDTO = new SupplierStatusCodesListResponseDTO();
        List<SrValidStatus> supplierStatus = new ArrayList<>();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        supplierStatus = supplierStatusCodesDAO.getSupplierStatusCodesList(businessUnits, request.getRStatus(), request.getMrp(), request.getCode(), request.getCodeDesc(), request.getAppliesToSupplier(), request.getAppliesToPart(), request.getAppliesToCommodity());
        responseDTO.setSupplierStatusCodes(supplierStatus);
        return responseDTO;
    }

    public CodeUpdateResponseDTO createSupplierStatusCode(SupplierStatusCreateRequestDTO request) throws Exception {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();

        Map<String, String> propertyMap  = new HashMap<String, String>();
        propertyMap.put("supplierStatus", request.getSupplierStatus());
        propertyMap.put("statusCode", request.getStatusCode());
        String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFoundWithMultipleProperty(
                SrValidStatus.class,
                propertyMap,
                request.getBusinessUnit(),
                true,
                false
        );
        if (!isNullorEmpty(duplicateMessage)) {
            response.setMessage(duplicateMessage);
            return response;
        }
        SrValidStatus supplierStatusCode = new SrValidStatus();
        supplierStatusCode.setStatusCode(request.getStatusCode());
        supplierStatusCode.setSupplierStatus(request.getSupplierStatus());
        supplierStatusCode.setStatusDesc(request.getStatusDesc());
        supplierStatusCode.setRStatus("A");
        supplierStatusCode.setTipDefault("F");
        supplierStatusCode.setRevisedBy(userInfo.getLoginId());
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        supplierStatusCode.setDateRevised(currentDBDate);
        supplierStatusCode.setAppliesToSupplier(isNullorEmpty(request.getAppliesToSupplier()) ? "F" : request.getAppliesToSupplier());
        supplierStatusCode.setAppliesToPart(isNullorEmpty(request.getAppliesToPart()) ? "F" : request.getAppliesToPart());
        supplierStatusCode.setAppliesToCommodity(isNullorEmpty(request.getAppliesToCommodity()) ? "F" : request.getAppliesToCommodity());
        supplierStatusCode.setPnAslStatus(request.getPnAslStatus());
        supplierStatusCode.setBusinessUnit(request.getBusinessUnit());
        boolean isSuccess = supplierStatusCodesDAO.createOrUpdateSupplierStatusCode(supplierStatusCode);
        response.setIsSuccess(isSuccess);
        if(isSuccess){
            response.setSrValidStatus(supplierStatusCodesDAO.getSupplierStatusCode(supplierStatusCode.getSupplierStatus(), supplierStatusCode.getBusinessUnit()));
        }
        return response;
    }

    public CodeUpdateResponseDTO reactivateSupplierStatusCode(SupplierStatusCodeUpdateRequestDTO request) throws Exception {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        if (request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    SrValidStatus.class,
                    "supplierStatus",
                    request.getSupplierStatus(),
                    request.getBusinessUnit(),
                    false,
                    request.isReactivating()
            );
            if (!isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        SrValidStatus supplierStatusCode = supplierStatusCodesDAO.getSupplierStatusCode(request.getSupplierStatus(), request.getBusinessUnit());
        if (supplierStatusCode != null) {
            supplierStatusCode.setRStatus("A");
            supplierStatusCode.setRevisedBy(userInfo.getLoginId());
            supplierStatusCode.setDateRevised(dateUtils.getCurrentUTCDate());
            boolean isSuccess = supplierStatusCodesDAO.createOrUpdateSupplierStatusCode(supplierStatusCode);
            response.setIsSuccess(isSuccess);
            response.setSrValidStatus(supplierStatusCode);
        } else {
            response.setIsSuccess(false);
            response.setMessage("SUPPLIER_STATUS_NOT_FOUND");
        }
        return response;
    }

    public CodeUpdateResponseDTO updateSupplierStatusCode(SupplierStatusCodeUpdateRequestDTO request) throws SQLException {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        SrValidStatus statusCode = supplierStatusCodesDAO.getSupplierStatusCode(request.getSupplierStatus(), request.getBusinessUnit());

        /*If current BU is MBU then check code usage in MBU as well as all CBU. 
          If current BU is CBU then check code usage in CBU and its MBU*/
        List<String> childBusinessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());

        if (request.isIsCodeDeleting()) {
            if (supplierPartDAO.getSupplierPartNumberStatus(request.getSupplierStatus(), childBusinessUnits).isEmpty()
                    && receivingCommodityDAO.getSupplierPartNumberStatus(request.getSupplierStatus(), childBusinessUnits).isEmpty()
                    && auditDAO.getAmType(request.getSupplierStatus(), childBusinessUnits).isEmpty()
                    && !gVendorDAO.isSupplierStatusUsed(request.getSupplierStatus(), childBusinessUnits)) {

                statusCode.setRStatus("I");

            } else {
                response.setIsSuccess(false);
                response.setMessage("SUPPLIER_STATUS_IS_BEING_USED");
                return response;
            }
        } else {
            //if (request.isIsDescriptionUpdating()) {
            statusCode.setStatusDesc(request.getStatusDesc());
            //}
            //if (request.isIsAppliesToSupplierUpdating()) {
            statusCode.setAppliesToSupplier(request.getAppliesToSupplier());
            //}
            //if (request.isIsAppliesToPartUpdating()) {
            statusCode.setAppliesToPart(request.getAppliesToPart());
            //}
            //if (request.isIsAppliesToCommodityUpdating()) {
            statusCode.setAppliesToCommodity(request.getAppliesToCommodity());
           // }
            //if (request.isIsPnAslStatusUpdating()) {
            statusCode.setPnAslStatus(request.getPnAslStatus());
            //}
        }
        statusCode.setRevisedBy(userInfo.getLoginId());
        statusCode.setDateRevised(dateUtils.getCurrentUTCDate());
        boolean isSuccess = supplierStatusCodesDAO.createOrUpdateSupplierStatusCode(statusCode);
        response.setIsSuccess(isSuccess);
        response.setSrValidStatus(statusCode);
        if(isSuccess){
            response.setSrValidStatus(supplierStatusCodesDAO.getSupplierStatusCode(statusCode.getSupplierStatus(), statusCode.getBusinessUnit()));
        }
        return response;
    }

}
