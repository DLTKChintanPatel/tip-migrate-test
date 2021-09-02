// LINT_TAG A7A37D027CB5103EC7A1F871F909C1E4D7342C8A2602E406A2C4160F59CC04
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AuditDAO;
//import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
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
import com.tiptech.tipqadatamodel.domain.SrPCodeStatus;
import com.tiptech.tipqadatamodel.domain.SrQICCodes;
import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.domain.SrVendorType;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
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
//import com.tiptech.tipqaservices.service.BusinessUnitService;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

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

    public CodeUpdateResponseDTO createCapabilityCode(CodeCreateRequestDTO request) throws SQLException {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();

        /*If current BU is MBU then check code usage in MBU as well as all CBU. 
          If current BU is CBU then check code usage in CBU and its MBU*/
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

        List<SrPCodeStatus> capabilities = new ArrayList<>();//get list of all codes for businessUnitList
        capabilities = processCapabilityDAO.isCapabilityCodeExists(request.getCode(), businessUnitList);

        SrPCodeStatus capabilityCode = new SrPCodeStatus();
        //if there is no existing CapabilityCode, simply add it
        if (capabilities.isEmpty()) {
            capabilityCode.setStatusCode(request.getCode());
            capabilityCode.setStatusDesc(request.getDescription());
            capabilityCode.setRStatus("A");
            capabilityCode.setBusinessUnit(request.getBusinessUnit());
            capabilityCode.setRevisedBy(userInfo.getLoginId());
            capabilityCode.setDateRevised(dateUtils.getCurrentUTCDate());
        } else {//check if capability is in use
            boolean isCapabilityCodeUsed = false;
            boolean wasBusinessCapabilityCreated = false;
            String currentBusinessUnit = request.getBusinessUnit();

            for (SrPCodeStatus codeStatus : capabilities) {
                if (codeStatus.getStatusCode().equals(request.getCode())) {

                    if (codeStatus.getRStatus().equals("A"))//if code is in use, end loop
                    {
                        isCapabilityCodeUsed = true;
                        break;
                    }
                    if (codeStatus.getBusinessUnit().equals(currentBusinessUnit)) {//if code was created previously, mark true;
                        wasBusinessCapabilityCreated = true;
                    }
                }
            }

            if (isCapabilityCodeUsed)//if code is in use, send error that code is active                
            {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage("CAPABILITY_CODE_DUPLICATE");
                return response;
            } else if (wasBusinessCapabilityCreated) {//reaches if all are inactive, but code was created before by this business unit
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setMessage("INACTIVE_CAPABILITY_CODE_ACCESSED");
                return response;
            } else {//reaches if all are inactive, but current business unit never created the code
                capabilityCode.setStatusCode(request.getCode());
                capabilityCode.setStatusDesc(request.getDescription());
                capabilityCode.setRStatus("A");
                capabilityCode.setBusinessUnit(request.getBusinessUnit());
                capabilityCode.setRevisedBy(userInfo.getLoginId());
                capabilityCode.setDateRevised(dateUtils.getCurrentUTCDate());
            }
        }

        boolean isSuccess = processCapabilityDAO.createOrUpdateCapabilityCode(capabilityCode);
        response.setIsSuccess(isSuccess);
        if(isSuccess){
            response.setSrpCodeStatus(processCapabilityDAO.getCapabilityCode(capabilityCode.getStatusCode(), capabilityCode.getBusinessUnit()));
        }
        return response;
    }

    public CodeUpdateResponseDTO reactivateCapabilityCode(CodeUpdateRequestDTO request) throws SQLException {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<SrPCodeStatus> capabilities = new ArrayList<>();
        capabilities = processCapabilityDAO.isCapabilityCodeExists(request.getCode(), businessUnits);
        String currentBusinessUnit = request.getBusinessUnit();
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        for (SrPCodeStatus capabilityCode : capabilities) {
            if (capabilityCode.getBusinessUnit().equals(currentBusinessUnit)) {
                capabilityCode.setRStatus("A");
                capabilityCode.setRevisedBy(userInfo.getLoginId());
                capabilityCode.setDateRevised(dateUtils.getCurrentUTCDate());
                boolean isSuccess = processCapabilityDAO.createOrUpdateCapabilityCode(capabilityCode);
                response.setIsSuccess(isSuccess);
                response.setSrpCodeStatus(capabilityCode);
                //response.setMessage(capabilityCode.getStatusDesc());
                return response;
            }
        }
        response.setIsSuccess(false);
        response.setMessage("CAPABILITY_CODE_NOT_FOUND");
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
        List<String> businessUnits = new ArrayList<>();
        if(request.getAllowQueryLbuCodeMaint() != null && request.getAllowQueryLbuCodeMaint().compareTo("T") == 0){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        }else{
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        tempSrVendorTypeList = supplierTypeDAO.getSupplierTypes(businessUnits, request.getrStatus(), request.getCode(), request.getCodeDesc());
        supplierTypeResponse.setSrVendorTypeList(tempSrVendorTypeList);

        return supplierTypeResponse;
    }

    public CodeUpdateResponseDTO createSupplierType(CodeCreateRequestDTO request) throws SQLException {
        SrVendorType srVendorType = new SrVendorType();
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        /*If current BU is MBU then check code usage in MBU as well as all CBU. 
          If current BU is CBU then check code usage in CBU and its MBU*/
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

        List<SrVendorType> supplierTypes = supplierTypeDAO.isSupplierTypeExists(businessUnitList, request.getCode());

        if (supplierTypes.isEmpty()) {
            srVendorType.setBusinessUnit(request.getBusinessUnit());
            srVendorType.setRStatus("A");
            srVendorType.setVendorType(request.getCode());
            srVendorType.setVendorTypeDesc(request.getDescription());
        } else {//check if SupplierType is in use
            boolean isSupplierTypeUsed = false;
            boolean wasSupplierTypeCreated = false;
            String currentBusinessUnit = request.getBusinessUnit();

            for (SrVendorType supplierType : supplierTypes) {
                if (supplierType.getVendorType().equals(request.getCode())) {

                    if (supplierType.getRStatus().equals("A"))//if code is in use, end loop
                    {
                        isSupplierTypeUsed = true;
                        break;
                    }
                    if (supplierType.getBusinessUnit().equals(currentBusinessUnit)) {//if code was created previously, mark true;
                        wasSupplierTypeCreated = true;
                    }
                }
            }
            if (isSupplierTypeUsed) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage("DUPLICATE_SUPPLIER_TYPE");
                return response;
            } else if (wasSupplierTypeCreated) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage("INACTIVE_SUPPLIER_TYPE_ACCESSED");
                return response;
            } else {
                srVendorType.setBusinessUnit(request.getBusinessUnit());
                srVendorType.setRStatus("A");
                srVendorType.setVendorType(request.getCode());
                srVendorType.setVendorTypeDesc(request.getDescription());
            }
        }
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
        List<String> childBusinessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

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

    public CodeUpdateResponseDTO reactivateSupplierType(CodeUpdateRequestDTO request) throws SQLException {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<SrVendorType> vendorTypes = new ArrayList<>();
        vendorTypes = supplierTypeDAO.isSupplierTypeExists(businessUnits, request.getCode());
        String currentBusinessUnit = request.getBusinessUnit();
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        for (SrVendorType supplierType : vendorTypes) {
            if (supplierType.getBusinessUnit().equals(currentBusinessUnit)) {
                supplierType.setRStatus("A");
                supplierType.setRevisedBy(userInfo.getLoginId());
                supplierType.setDateRevised(dateUtils.getCurrentUTCDate());
                boolean isSuccess = supplierTypeDAO.createOrUpdateSupplierType(supplierType);
                response.setIsSuccess(isSuccess);
                response.setSrVendorType(supplierType);
                return response;
            }
        }
        response.setIsSuccess(false);
        response.setMessage("SUPPLIER_NOT_FOUND");
        return response;
    }

    public SurveyApprovalListingResponseDTO getSurveyApprovalClasses(CodeRequestDTO request) {
        SurveyApprovalListingResponseDTO surveyApprovalResponse = new SurveyApprovalListingResponseDTO();
        List<GAppClass> tempGAppClassList = new ArrayList<>();
        List<String> businessUnits = new ArrayList<>();
        if(request.getAllowQueryLbuCodeMaint() != null && request.getAllowQueryLbuCodeMaint().compareTo("T") == 0){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        }else{
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        tempGAppClassList = gApprovalClassDAO.getSurveyApprovalClasses(businessUnits, request.getrStatus(), request.getCode(), request.getCodeDesc());
        surveyApprovalResponse.setgAppClass(tempGAppClassList);

        return surveyApprovalResponse;
    }

    public CodeUpdateResponseDTO createSurveyApprovalClass(CodeCreateRequestDTO request) throws SQLException {
        GAppClass gAppClass = new GAppClass();
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

        List<GAppClass> surveyApprovalList = new ArrayList<>();
        surveyApprovalList = gApprovalClassDAO.isSurveyApprovalClassExists(businessUnitList, request.getCode());

        if (surveyApprovalList.isEmpty()) {
            gAppClass.setBusinessUnit(request.getBusinessUnit());
            gAppClass.setRStatus("A");
            gAppClass.setAppClass(request.getCode());
            gAppClass.setAppDescription(request.getDescription());
        } else {//check if SurveyClass is in use
            boolean isSurveyApprovalUsed = false;
            boolean wasSurveyApprovalCreated = false;
            String currentBusinessUnit = request.getBusinessUnit();

            for (GAppClass surveyApprovalClass : surveyApprovalList) {
                if (surveyApprovalClass.getAppClass().equals(request.getCode())) {
                    if (surveyApprovalClass.getRStatus().equals("A"))//if code is in use
                    {
                        isSurveyApprovalUsed = true;
                        break;
                    }
                    if (surveyApprovalClass.getBusinessUnit().equals(currentBusinessUnit)) {
                        wasSurveyApprovalCreated = true;
                    }
                }
            }
            if (isSurveyApprovalUsed) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage("DUPLICATE_SURVEY_APPROVAL");
                return response;
            } else if (wasSurveyApprovalCreated) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage("INACTIVE_SURVEY_APPROVAL_CLASS_ACCESSED");
                return response;
            } else {
                //reaches if all are inactive
                gAppClass.setBusinessUnit(request.getBusinessUnit());
                gAppClass.setRStatus("A");
                gAppClass.setAppClass(request.getCode());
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

    public CodeUpdateResponseDTO reactivateSurveyApprovalClass(CodeUpdateRequestDTO request) throws SQLException {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GAppClass> surveyApprovalList = new ArrayList<>();
        surveyApprovalList = gApprovalClassDAO.isSurveyApprovalClassExists(businessUnits, request.getCode());
        String currentBusinessUnit = request.getBusinessUnit();
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        for (GAppClass surveyClass : surveyApprovalList) {
            if (surveyClass.getBusinessUnit().equals(currentBusinessUnit)) {
                surveyClass.setRStatus("A");
                surveyClass.setRevisedBy(userInfo.getLoginId());
                surveyClass.setDateRevised(dateUtils.getCurrentUTCDate());
                boolean isSuccess = gApprovalClassDAO.createOrUpdateSurveyApprovalClass(surveyClass);
                response.setIsSuccess(isSuccess);
                response.setgAppClass(surveyClass);
            }
        }
        
        if(surveyApprovalList.size() == 0){
            response.setIsSuccess(false);
            response.setMessage("SURVEY_NOT_FOUND");
        }
               
        return response;
    }

    public CodeUpdateResponseDTO updateSurveyApprovalClass(CodeUpdateRequestDTO request) throws SQLException {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        GAppClass gAppClass = gApprovalClassDAO.getSurveyApprovalClass(request.getCode(), request.getBusinessUnit());
        /* If current BU is Master BU check code usage in MBU as well as CBU, else just check in CBU*/
        List<String> childBusinessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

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
        List<String> businessUnits = new ArrayList();
        if(request.getAllowQueryLbuCodeMaint() != null && request.getAllowQueryLbuCodeMaint().compareTo("T") == 0){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        }else{
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        tempSrQICCodesList = srQICCodesDAO.getSrQICCodesList(businessUnits, request.getrStatus(), request.getCode(), request.getCodeDesc());
        srQICCodeListResponse.setSrQICCodeList(tempSrQICCodesList);

        return srQICCodeListResponse;
    }

    public CodeUpdateResponseDTO createSrQICCode(CodeCreateRequestDTO request) throws SQLException {
        SrQICCodes srQICCodes = new SrQICCodes();
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<SrQICCodes> qIndicatorList = srQICCodesDAO.isSrQICCodeExists(businessUnitList, request.getCode());

        if (qIndicatorList.isEmpty()) {//if there is no srQICCodes, simply add it.
            srQICCodes.setBusinessUnit(request.getBusinessUnit());
            srQICCodes.setrStatus("A");
            srQICCodes.setQicCode(request.getCode());
            // TWJ- 3353 - If description null then copy code to desc.
            srQICCodes.setQicDesc(!isNullorEmpty(request.getDescription()) ? request.getDescription() : request.getCode());
        } else {//check if quality Indicator is in use
            boolean isQIndicatorUsed = false;
            boolean wasBusinessQIndicatorCreated = false;
            String currentBusinessUnit = request.getBusinessUnit();
            for (SrQICCodes QIcodes : qIndicatorList) {
                if (QIcodes.getQicCode().equals(request.getCode())) {
                    if (QIcodes.getrStatus().equals("A")) {
                        isQIndicatorUsed = true;
                        break;
                    }
                    if (QIcodes.getBusinessUnit().equals(currentBusinessUnit)) {
                        wasBusinessQIndicatorCreated = true;
                    }
                }
            }

            if (isQIndicatorUsed)//if code is in use, send error that code is active
            {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage("DUPLICATE_QIC_CODE");
                return response;
            } else if (wasBusinessQIndicatorCreated)//reaches if all are inactive, but code was created before
            {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setMessage("INACTIVE_QUALITY_INDICATOR_CODE_ACCESSED");
                return response;
            } else {//reaches if all are inactive, but current business unit never created the code                
                srQICCodes.setBusinessUnit(request.getBusinessUnit());
                srQICCodes.setrStatus("A");
                srQICCodes.setQicCode(request.getCode());
                srQICCodes.setQicDesc(request.getDescription());
            }

        }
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

    public CodeUpdateResponseDTO reactivateSrQICCode(CodeUpdateRequestDTO request) throws SQLException {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<SrQICCodes> SrQICCodesList = new ArrayList<>();
        SrQICCodesList = srQICCodesDAO.isSrQICCodeExists(businessUnits, request.getCode());
        String currentBusinessUnit = request.getBusinessUnit();
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        for (SrQICCodes QICCode : SrQICCodesList) {
            if (QICCode.getBusinessUnit().equals(currentBusinessUnit)) {
                QICCode.setrStatus("A");
                QICCode.setRevisedBy(userInfo.getLoginId());
                QICCode.setDateRevised(dateUtils.getCurrentUTCDate());
                boolean isSuccess = srQICCodesDAO.createOrUpdateSrQICCode(QICCode);
                response.setIsSuccess(isSuccess);
                response.setSrQICCodes(QICCode);
                return response;
            }
        }
        response.setIsSuccess(false);
        response.setMessage("QIC_NOT_FOUND");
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
        List<String> childBusinessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

        if (request.isDoDeleteCode()) {
            if (!srQICCodesDAO.isQICCodeUsedBySupplier(request.getCode(), childBusinessUnits)) {
                if (!srQICCodesDAO.isQICCodeUsedBySrCategory(request.getCode(), childBusinessUnits)) {
                    srQICCode.setrStatus("I");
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
        List<String> businessUnits = new ArrayList();
        if(request.getAllowQueryLbuCodeMaint() != null && request.getAllowQueryLbuCodeMaint().compareTo("T") == 0){
                businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        }else{
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        supplierStatus = supplierStatusCodesDAO.getSupplierStatusCodesList(businessUnits, request.getrStatus(), request.getMrp(), request.getCode(), request.getCodeDesc(), request.getAppliesToSupplier(), request.getAppliesToPart(), request.getAppliesToCommodity());
        responseDTO.setSupplierStatusCodes(supplierStatus);
        return responseDTO;
    }

    public CodeUpdateResponseDTO createSupplierStatusCode(SupplierStatusCreateRequestDTO request) throws SQLException {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();

        /*If current BU is MBU then check code usage in MBU as well as all CBU. 
          If current BU is CBU then check code usage in CBU and its MBU*/
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

        List<SrValidStatus> SupplierStatusCodes = supplierStatusCodesDAO.isSupplierStatusCodeExists(request.getSupplierStatus(), businessUnitList);
        SrValidStatus supplierStatusCode = new SrValidStatus();
        if (SupplierStatusCodes.isEmpty()) {
            supplierStatusCode.setStatusCode(request.getStatusCode());
            supplierStatusCode.setSupplierStatus(request.getSupplierStatus());
            supplierStatusCode.setStatusDesc(request.getStatusDesc());
            supplierStatusCode.setRStatus("A");
            supplierStatusCode.setTipDefault("F");
            supplierStatusCode.setRevisedBy(userInfo.getLoginId());
            Date currentDBDate = dateUtils.getCurrentUTCDate();
            supplierStatusCode.setDateRevised(currentDBDate);
            supplierStatusCode.setAppliesToSupplier(StringHelper.isNullorEmpty(request.getAppliesToSupplier()) ? "F" : request.getAppliesToSupplier());
            supplierStatusCode.setAppliesToPart(StringHelper.isNullorEmpty(request.getAppliesToPart()) ? "F" : request.getAppliesToPart());
            supplierStatusCode.setAppliesToCommodity(StringHelper.isNullorEmpty(request.getAppliesToCommodity()) ? "F" : request.getAppliesToCommodity());
            supplierStatusCode.setPnAslStatus(request.getPnAslStatus());
            supplierStatusCode.setBusinessUnit(request.getBusinessUnit());
        } else {
            boolean isSrStatusUsed = false;
            boolean wasSrStatusedCreated = false;
            String currentBusinessUnit = request.getBusinessUnit();

            for (SrValidStatus supplierCode : SupplierStatusCodes) {
                if (supplierCode.getSupplierStatus().equals(request.getSupplierStatus())) {
                    if (supplierCode.getRStatus().equals("A"))//if code is in use, end loop
                    {
                        isSrStatusUsed = true;
                        break;
                    }
                    if (supplierCode.getBusinessUnit().equals(currentBusinessUnit)) {
                        wasSrStatusedCreated = true;
                    }
                }
            }
            if (isSrStatusUsed) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage("DUPLICATE_SUPPLIER_STATUS");
                return response;
            } else if (wasSrStatusedCreated) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage("INACTIVE_SUPPLIER_STATUS_CODE_ACCESSED");
                return response;
            } else//reaches if all are inactive, and current business unit never created the code
            {
                supplierStatusCode.setStatusCode(request.getStatusCode());
                supplierStatusCode.setSupplierStatus(request.getSupplierStatus());
                supplierStatusCode.setStatusDesc(request.getStatusDesc());
                supplierStatusCode.setRStatus("A");
                supplierStatusCode.setTipDefault("F");
                supplierStatusCode.setRevisedBy(userInfo.getLoginId());
                Date currentDBDate = dateUtils.getCurrentUTCDate();
                supplierStatusCode.setDateRevised(currentDBDate);
                supplierStatusCode.setAppliesToSupplier(StringHelper.isNullorEmpty(request.getAppliesToSupplier()) ? "F" : request.getAppliesToSupplier());
                supplierStatusCode.setAppliesToPart(StringHelper.isNullorEmpty(request.getAppliesToPart()) ? "F" : request.getAppliesToPart());
                supplierStatusCode.setAppliesToCommodity(StringHelper.isNullorEmpty(request.getAppliesToCommodity()) ? "F" : request.getAppliesToCommodity());
                supplierStatusCode.setPnAslStatus(request.getPnAslStatus());
                supplierStatusCode.setBusinessUnit(request.getBusinessUnit());
            }
        }
        boolean isSuccess = supplierStatusCodesDAO.createOrUpdateSupplierStatusCode(supplierStatusCode);
        response.setIsSuccess(isSuccess);
        if(isSuccess){
            response.setSrValidStatus(supplierStatusCodesDAO.getSupplierStatusCode(supplierStatusCode.getSupplierStatus(), supplierStatusCode.getBusinessUnit()));
        }
        return response;
    }

    public CodeUpdateResponseDTO reactivateSupplierStatusCode(SupplierStatusCodeUpdateRequestDTO request) throws SQLException {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<SrValidStatus> SupplierStatusList = new ArrayList<>();
        SupplierStatusList = supplierStatusCodesDAO.isSupplierStatusCodeExists(request.getSupplierStatus(), businessUnits);
        String currentBusinessUnit = request.getBusinessUnit();
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        for (SrValidStatus supplierStatusCode : SupplierStatusList) {
            if (supplierStatusCode.getBusinessUnit().equals(currentBusinessUnit)) {
                supplierStatusCode.setRStatus("A");
                supplierStatusCode.setRevisedBy(userInfo.getLoginId());
                supplierStatusCode.setDateRevised(dateUtils.getCurrentUTCDate());
                boolean isSuccess = supplierStatusCodesDAO.createOrUpdateSupplierStatusCode(supplierStatusCode);
                response.setIsSuccess(isSuccess);
                response.setSrValidStatus(supplierStatusCode);
                return response;
            }
        }
        response.setIsSuccess(false);
        response.setMessage("SUPPLIER_STATUS_NOT_FOUND");
        return response;
    }

    public CodeUpdateResponseDTO updateSupplierStatusCode(SupplierStatusCodeUpdateRequestDTO request) throws SQLException {
        CodeUpdateResponseDTO response = new CodeUpdateResponseDTO();
        SrValidStatus statusCode = supplierStatusCodesDAO.getSupplierStatusCode(request.getSupplierStatus(), request.getBusinessUnit());

        /*If current BU is MBU then check code usage in MBU as well as all CBU. 
          If current BU is CBU then check code usage in CBU and its MBU*/
        List<String> childBusinessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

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
