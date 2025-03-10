// LINT_TAG 6B1324E5C13ECC26154EAFBA7541AE3E98C0DE68F6E40F08A2F60DCA6C12D726
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.LocationDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.AmTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.CaApprovals;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CaTypeCaCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeCategoryCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeDefectLocationRel;
import com.tiptech.tipqadatamodel.domain.CaTypeExt;
import com.tiptech.tipqadatamodel.domain.CaTypeExtHist;
import com.tiptech.tipqadatamodel.domain.CaTypeFactoryCodeRel;
import com.tiptech.tipqadatamodel.domain.CaTypeHist;
import com.tiptech.tipqadatamodel.domain.CaTypeProcessCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.CaTypeStdLnRel;
import com.tiptech.tipqadatamodel.domain.CaTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.domain.ChTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.CmTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.FmeTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GSecToCaType;
import com.tiptech.tipqadatamodel.domain.NcTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaProcessReportFullDTO;
import com.tiptech.tipqadatamodel.dto.CaReportTypeRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaReportTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeCategoryCdRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeCauseCdRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeCorrectCdRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeDefectLocRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeFactoryCdRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeProcessCdRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeStdLnRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CaTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeApprGroupRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCategoryCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCategoryCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCategoryCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCategoryCdRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCauseCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCauseCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCauseCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCauseCdRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCorrectCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCorrectCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCorrectCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCorrectCdRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeDefectLocRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeDefectLocRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeDefectLocRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeDefectLocRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeFactoryCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeFactoryCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeFactoryCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeFactoryCdRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeProcessCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeProcessCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeProcessCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeProcessCdRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeStdLnRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeStdLnRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeStdLnRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeStdLnRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeTaskPlanTempRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeTaskPlanTempRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeTaskPlanTempRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeTaskPlanTempRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeUpdateSaveResponseDTO;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
@Service(value = "CaTypeService")
@Scope("singleton")
public class CaTypeService {

    final static Logger logger = LogManager.getLogger(CaTypeService.class);

    @Autowired
    private CaTypeDAO caTypeDAO;
    
    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private MemoService memoService;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private GCauseCodesDAO gCauseCodesDAO;

    @Autowired
    private DefectLocationDAO defectLocationDAO;

    @Autowired
    private FactoryDAO factoryDAO;

    @Autowired
    private GProcessCodesDAO gProcessCodesDAO;

    @Autowired
    private UtilService utilService;

    @Autowired
    private LocationDAO locationDAO;

    
    public CaTypeListResponseDTO getCaTypeList(CaTypeRequestDTO request) {
        CaTypeListResponseDTO response = new CaTypeListResponseDTO();
        List<String> businessUnitList = new ArrayList<String>();
        if("F".equals(userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint())) {
             businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        } else{
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        }
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        List<String> editAllowedTypeList = null;
        if (utilService.isSupplierRestricted()) {
            editAllowedTypeList = utilService.getViewAllowedTypeList("CATypesEdit");
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                response.setCaTypeList(new ArrayList<>());
                return response;
            }
        }
        List<CaType> caTypeList = new ArrayList<>();
        if(isNullorEmpty(request.getUseRisk())) {
            caTypeList = caTypeDAO.getCaTypeList(request.getType(), businessUnitList, true, editAllowedTypeList);

        } else {
            caTypeList = caTypeDAO.getCaTypeListUsingRisk(request.getType(), businessUnitList, request.getUseRisk(), true, editAllowedTypeList);
        }
        if(caTypeList != null) {
            for (CaType caType : caTypeList) {
                if (caType.getCaTypeExt() == null) {
                    CaTypeExt caTypeExt = new CaTypeExt();
                    caTypeExt.setUseEmailForCa(gBusinessUnit.getUseEmailForCa());
                    caTypeExt.setNotiTempltEscalation("Default CA Escalation Template");
                    caTypeExt.setNotiTempltReassigned("Default CA Notification Template");
                    caTypeExt.setNotiTempltWarnUser("Default CA Escalation Template");
                    caType.setCaTypeExt(caTypeExt);
                } else {
                    caType.getCaTypeExt().setCaType(null);
                    if (caType.getCaTypeExt().getUseEmailForCa() == null) {
                        caType.getCaTypeExt().setUseEmailForCa(gBusinessUnit.getUseEmailForCa());
                    }
                }
            }
        }
        response.setCaTypeList(caTypeList);
        return response;
    }
    
    public CaTypeHistListResponseDTO getCaTypeHistList(CaTypeRequestDTO request) {
        CaTypeHistListResponseDTO response = new CaTypeHistListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        List<CaTypeHist> caTypeHistList = caTypeDAO.getCaTypeHistList(request.getType(), businessUnitList, true, null);
        if(caTypeHistList != null) {
            for (CaTypeHist caTypeHist : caTypeHistList) {
                if (caTypeHist.getCaTypeExt() == null) {
                    CaTypeExtHist caTypeExt = new CaTypeExtHist();
                    caTypeExt.setUseEmailForCa(gBusinessUnit.getUseEmailForCa());
                    caTypeExt.setNotiTempltEscalation("Default CA Escalation Template");
                    caTypeExt.setNotiTempltReassigned("Default CA Notification Template");
                    caTypeExt.setNotiTempltWarnUser("Default CA Escalation Template");
                    caTypeHist.setCaTypeExt(caTypeExt);
                } else {
                    caTypeHist.getCaTypeExt().setCaTypeHist(null);
                    if (caTypeHist.getCaTypeExt().getUseEmailForCa() == null) {
                        caTypeHist.getCaTypeExt().setUseEmailForCa(gBusinessUnit.getUseEmailForCa());
                    }
                }
            }
        }
        response.setCaTypeHistList(caTypeHistList);
        return response;
    }

    public CaTypeUpdateSaveResponseDTO updateSaveCaTypeRecord(CaTypeUpdateSaveRequestDTO request) {
        CaTypeUpdateSaveResponseDTO response = new CaTypeUpdateSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getCaTypeRecord().getBusinessUnit());
        CaType caTypeRecord = caTypeDAO.getCaType(businessUnits, request.getCaTypeRecord().getType());
        if(!isNull(caTypeRecord) && request.isIsNew()) {
            response.setMessage("DUPLICATE_CA_TYPE");
            return response;
        }
        CaType newCaTypeRecord = new CaType();
        if(request.isIsNew()) {
            CaTypeHist caTypeHist = caTypeDAO.getCaTypeHist(request.getCaTypeRecord().getType(), null, businessUnits);
            if (request.getUseHistory() == null) {
                if (!isNull(caTypeHist) && isNull(caTypeRecord)) {
                    response.setMessage("DUPLICATE_CA_TYPE_USE_HISTORY");
                    return response;
                }
                BeanUtils.copyProperties(request.getCaTypeRecord(), newCaTypeRecord);
            } else {
                if(!isNull(caTypeHist) && isNull(caTypeRecord)){
                    String[] excluded = {"caTypePk"};
                    caTypeRecord = new CaType();
                    caTypeRecord.setCaTypeExt(new CaTypeExt());
                    BeanUtils.copyProperties(caTypeHist, caTypeRecord, excluded);
                    BeanUtils.copyProperties(caTypeHist.getCaTypeExt(), caTypeRecord.getCaTypeExt(), excluded);
                }
                if (!request.getUseHistory()) {
                    BeanUtils.copyProperties(request.getCaTypeRecord(), newCaTypeRecord);
                    newCaTypeRecord.setTypeRev(caTypeRecord.getTypeRev());
                } else {
                    BeanUtils.copyProperties(caTypeRecord, newCaTypeRecord);
                }
            }
        } else if (!isNull(caTypeRecord)) {
            BeanUtils.copyProperties(request.getCaTypeRecord(), newCaTypeRecord);
        } else {
            response.setMessage("CA_TYPE_NOT_FOUND");
            return response;
        }
        newCaTypeRecord.setTypeRev(newCaTypeRecord.getTypeRev() + 1);
        newCaTypeRecord.setRevDate(utilDAO.getCurrentUTCDate());
        newCaTypeRecord.setWhoModified(userInfo.getLoginId());
        if(request.getCaTypeRecord().isCaTypeCommentsUpdated() && (request.getUseHistory() == null || !request.getUseHistory())) {
            newCaTypeRecord.setCommentsMtsn(memoService.saveMemo("CA", newCaTypeRecord.getBusinessUnit(), request.getCaTypeRecord().getCaTypeCommentsText(), 0L));
        }
        newCaTypeRecord.getCaTypeExt().setCaType(newCaTypeRecord);
        newCaTypeRecord.getCaTypeExt().setBusinessUnit(newCaTypeRecord.getBusinessUnit());
        newCaTypeRecord.getCaTypeExt().setTypeCode(newCaTypeRecord.getType());
        newCaTypeRecord.getCaTypeExt().setTypeRev(newCaTypeRecord.getTypeRev());
        if (isNullorEmpty(newCaTypeRecord.getCaTypeExt().getForceActionDueDate())) {
            newCaTypeRecord.getCaTypeExt().setForceActionDueDate("F");
        }
        if (isNullorEmpty(newCaTypeRecord.getCaTypeExt().getTabOptForContainmentAction())) {
            newCaTypeRecord.getCaTypeExt().setTabOptForContainmentAction("D");
        }
        caTypeDAO.updateSaveCaTypeRecord(newCaTypeRecord, request.isIsNew());
        caTypeRecord = caTypeDAO.getCaType(businessUnits, request.getCaTypeRecord().getType());
        response.setCaTypeRecord(caTypeRecord);
        return response;
    }

    public BaseDTO deleteCaTypeRecord(CaTypeRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CaType caTypeRecord = caTypeDAO.getCaType(businessUnits, request.getType());
        if (!isNull(caTypeRecord)) {
            deleteCaTypeRelations(request.getType(), request.getBusinessUnit());
            caTypeDAO.deleteObjects(Arrays.asList(caTypeRecord.getCaTypeExt(), caTypeRecord));
        } else {
            response.setMessage("CA_TYPE_NOT_FOUND");
        }

        return response;
    }
    
    public CaTypeApprGroupRelListResponseDTO getCaTypeApprGroupRelList(CaTypeRequestDTO request) {
        CaTypeApprGroupRelListResponseDTO response = new CaTypeApprGroupRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeApprGroupRelDTO> caTypeApprGroupRelList = caTypeDAO.getCaTypeApprGroupRelList(request.getType(), businessUnitList);
        response.setCaTypeApprGroupRelList(caTypeApprGroupRelList);
        return response;
    }

    public CaTypeApprGroupRelUpdateSaveResponseDTO updateSaveCaApprGroupRelRecord(CaTypeApprGroupRelUpdateSaveRequestDTO request) {
        CaTypeApprGroupRelUpdateSaveResponseDTO response = new CaTypeApprGroupRelUpdateSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getCaTypeApprGroupRelRecord().getBusinessUnit());
        CaApprovals newCaApprovalsRecord = new CaApprovals();
        String[] excluded = {"dateModified", "whoModified", "groupDesc"};
        BeanUtils.copyProperties(request.getCaTypeApprGroupRelRecord(), newCaApprovalsRecord, excluded);
        GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(businessUnits, request.getCaTypeApprGroupRelRecord().getGroupId());
        if (isNull(gApprGroups)) {
            response.setMessage("PLEASE_ENTER_VALID_APPROVAL_GROUP");
            return response;
        }

        if(!StringHelper.isNullorEmpty(request.getCaTypeApprGroupRelRecord().getLocateCode())) {
            GLocationCodes locationRecord = locationDAO.getLocationCodeByModule(businessUnits, "CA", request.getCaTypeApprGroupRelRecord().getLocateCode().toUpperCase());
            boolean locationExist = !isNull(locationRecord);
            if (!locationExist) {
                response.setMessage("INVALID_LOCATION_CODE");
                return response;
            }

        }

        if(request.isIsNew()) {
            newCaApprovalsRecord.setCaApprovalsPk(0);
            newCaApprovalsRecord.setBusinessUnit(request.getCaTypeApprGroupRelRecord().getBusinessUnit());
            if(!isNull(caTypeDAO.getCaTypeApprGroupRel(request.getCaTypeApprGroupRelRecord().getCaType(), request.getCaTypeApprGroupRelRecord().getGroupId(), businessUnits))) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_APPR_GROUP_REL");
                return response;
            }
        } else {
            if(!caTypeDAO.verifyCaTypeApprGroupRelRecord(newCaApprovalsRecord)) {
                response.setMessage("CA_TYPE_APPR_GROUP_REL_NOT_FOUND");
                return response;
            }
            CaTypeApprGroupRelDTO existingRec = caTypeDAO.getCaTypeApprGroupRel(newCaApprovalsRecord.getCaType(),
                    newCaApprovalsRecord.getGroupId(), businessUnits);
            if (!isNull(existingRec) && utilService.isDuplicateBasedOnPk(existingRec.getCaApprovalsPk(), newCaApprovalsRecord.getCaApprovalsPk())) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_APPR_GROUP_REL");
                return response;
            }
        }
        newCaApprovalsRecord.setOrigBusinessUnit(gApprGroups.getBusinessUnit());
        newCaApprovalsRecord.setDateModified(utilDAO.getCurrentUTCDate());
        newCaApprovalsRecord.setWhoModified(userInfo.getLoginId());
        caTypeDAO.updateSaveCaTypeApprGroupRelRecord(newCaApprovalsRecord, request.isIsNew());
        CaTypeApprGroupRelDTO dto = caTypeDAO.getCaTypeApprGroupRel(request.getCaTypeApprGroupRelRecord().getCaType(), request.getCaTypeApprGroupRelRecord().getGroupId(), businessUnits);
        response.setCaTypeApprGroupRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCaTypeApprGroupRelRecord(CaTypeApprGroupRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
       List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CaTypeApprGroupRelDTO dto = caTypeDAO.getCaTypeApprGroupRel(request.getCaType(), request.getGroupId(), businessUnits);
        if (!isNull(dto)) {
            caTypeDAO.deleteCaTypeApprGroupRelRecord(dto.getCaType(), dto.getGroupId(), dto.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_APPR_GROUP_REL_NOT_FOUND");
        }

        return response;
    }

    public CaTypeCategoryCdRelListResponseDTO getCaTypeCategoryCdRelList(CaTypeRequestDTO request) {
        CaTypeCategoryCdRelListResponseDTO response = new CaTypeCategoryCdRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeCategoryCdRelDTO> caTypeCategoryCdRelList = caTypeDAO.getCaTypeCategoryCdRelList(request.getType(), businessUnitList);
        response.setCaTypeCategoryCdRelList(caTypeCategoryCdRelList);
        return response;
    }
    
    public CaTypeCategoryCdRelUpdateSaveResponseDTO updateSaveCaTypeCategoryCdRelRecord(CaTypeCategoryCdRelUpdateSaveRequestDTO request) {
        CaTypeCategoryCdRelUpdateSaveResponseDTO response = new CaTypeCategoryCdRelUpdateSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getCaTypeCategoryCdRelRecord().getBusinessUnit());
        
        CaTypeCategoryCdRel newCaTypeCategoryCdRelRecord = new CaTypeCategoryCdRel();
        String[] excluded = {"categoryDesc"};
        BeanUtils.copyProperties(request.getCaTypeCategoryCdRelRecord(), newCaTypeCategoryCdRelRecord, excluded);
        GCategory gCategory = correctiveActionDAO.getGCategoryCodeForCA(request.getCaTypeCategoryCdRelRecord().getCaCategory(), businessUnits);
        if (isNull(gCategory)) {
            response.setMessage("ENTER_VALID_CATEGORY_CODE");
            return response;
        }
        if(request.isIsNew()) {
            newCaTypeCategoryCdRelRecord.setCaTypeCategoryCdRelPk(0);
            newCaTypeCategoryCdRelRecord.setBusinessUnit(request.getCaTypeCategoryCdRelRecord().getBusinessUnit());
            if(caTypeDAO.getCaTypeCategoryCdRel(request.getCaTypeCategoryCdRelRecord().getCaType(), request.getCaTypeCategoryCdRelRecord().getCaCategory(), businessUnits) != null) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_CATEGORY_CD_REL");
                return response;
            }
        } else {
            if(!caTypeDAO.verifyCaTypeCategoryCdRelRecord(newCaTypeCategoryCdRelRecord)) {
                response.setMessage("CA_TYPE_CATEGORY_CD_REL_NOT_FOUND");
                return response;
            }
            CaTypeCategoryCdRelDTO existingRec = caTypeDAO.getCaTypeCategoryCdRel(newCaTypeCategoryCdRelRecord.getCaType(),
                    newCaTypeCategoryCdRelRecord.getCaCategory(), businessUnits);
            if (!isNull(existingRec) && utilService.isDuplicateBasedOnPk(existingRec.getCaTypeCategoryCdRelPk(), newCaTypeCategoryCdRelRecord.getCaTypeCategoryCdRelPk())) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_CATEGORY_CD_REL");
                return response;
            }
        }
        newCaTypeCategoryCdRelRecord.setOrigBusinessUnit(gCategory.getBusinessUnit());
        caTypeDAO.updateSaveCaTypeCategoryCdRelRecord(newCaTypeCategoryCdRelRecord, request.isIsNew());
        CaTypeCategoryCdRelDTO dto = caTypeDAO.getCaTypeCategoryCdRel(request.getCaTypeCategoryCdRelRecord().getCaType(), request.getCaTypeCategoryCdRelRecord().getCaCategory(), businessUnits);
        response.setCaTypeCategoryCdRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCaTypeCategoryCdRelRecord(CaTypeCategoryCdRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CaTypeCategoryCdRelDTO dto = caTypeDAO.getCaTypeCategoryCdRel(request.getCaType(), request.getCaCategory(), businessUnits);
        if (!isNull(dto)) {
            caTypeDAO.deleteCaTypeCategoryCdRelRecord(dto.getCaType(), dto.getCaCategory(), dto.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_CATEGORY_CD_REL_NOT_FOUND");
        }

        return response;
    }
    
    public CaTypeCauseCdRelListResponseDTO getCaTypeCauseCdRelList(CaTypeRequestDTO request) {
        CaTypeCauseCdRelListResponseDTO response = new CaTypeCauseCdRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeCauseCdRelDTO> caTypeCauseCdRelList = caTypeDAO.getCaTypeCauseCdRelList(request.getType(), businessUnitList);
        response.setCaTypeCauseCdRelList(caTypeCauseCdRelList);
        return response;
    }
    
    public CaTypeCauseCdRelUpdateSaveResponseDTO updateSaveCaTypeCauseCdRelRecord(CaTypeCauseCdRelUpdateSaveRequestDTO request) {
        CaTypeCauseCdRelUpdateSaveResponseDTO response = new CaTypeCauseCdRelUpdateSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getCaTypeCauseCdRelRecord().getBusinessUnit());
        CaTypeCcCdRel newCaTypeCauseCdRelRecord = new CaTypeCcCdRel();
        String[] excluded = {"causeLongDesc"};
        BeanUtils.copyProperties(request.getCaTypeCauseCdRelRecord(), newCaTypeCauseCdRelRecord, excluded);
        GCauseCodes causeCodeRecord = gCauseCodesDAO.getCauseCodeByModuleName(request.getCaTypeCauseCdRelRecord().getCauseCode(), businessUnits, "CA");
        if(isNull(causeCodeRecord)){
            response.setMessage("INVALID_CAUSE_CODE");
            return response;
        }
        if(request.isIsNew()) {
            newCaTypeCauseCdRelRecord.setCaTypeCcCdRelPk(0);
            newCaTypeCauseCdRelRecord.setBusinessUnit(request.getCaTypeCauseCdRelRecord().getBusinessUnit());
            if(caTypeDAO.getCaTypeCauseCdRel(request.getCaTypeCauseCdRelRecord().getCaType(), request.getCaTypeCauseCdRelRecord().getCauseCode(), businessUnits) != null) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_CAUSE_CD_REL");
                return response;
            }
        } else {
            if(!caTypeDAO.verifyCaTypeCauseCdRelRecord(newCaTypeCauseCdRelRecord)) {
                response.setMessage("CA_TYPE_CAUSE_CD_REL_NOT_FOUND");
                return response;
            }
            CaTypeCauseCdRelDTO existingRec = caTypeDAO.getCaTypeCauseCdRel(newCaTypeCauseCdRelRecord.getCaType(),
                    newCaTypeCauseCdRelRecord.getCauseCode(), businessUnits);
            if (!isNull(existingRec) && utilService.isDuplicateBasedOnPk(existingRec.getCaTypeCcCdRelPk(), newCaTypeCauseCdRelRecord.getCaTypeCcCdRelPk())) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_CAUSE_CD_REL");
                return response;
            }
        }
        newCaTypeCauseCdRelRecord.setOrigBusinessUnit(causeCodeRecord.getBusinessUnit());
        caTypeDAO.updateSaveCaTypeCauseCdRelRecord(newCaTypeCauseCdRelRecord, request.isIsNew());
        CaTypeCauseCdRelDTO dto = caTypeDAO.getCaTypeCauseCdRel(request.getCaTypeCauseCdRelRecord().getCaType(), request.getCaTypeCauseCdRelRecord().getCauseCode(), businessUnits);
        response.setCaTypeCauseCdRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCaTypeCauseCdRelRecord(CaTypeCauseCdRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CaTypeCauseCdRelDTO dto = caTypeDAO.getCaTypeCauseCdRel(request.getCaType(), request.getCauseCode(), businessUnits);
        if (!isNull(dto)) {
            caTypeDAO.deleteCaTypeCauseCdRelRecord(dto.getCaType(), dto.getCauseCode(), dto.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_CAUSE_CD_REL_NOT_FOUND");
        }

        return response;
    }
    
    public CaTypeCorrectCdRelListResponseDTO getCaTypeCorrectCdRelList(CaTypeRequestDTO request) {
        CaTypeCorrectCdRelListResponseDTO response = new CaTypeCorrectCdRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeCorrectCdRelDTO> caTypeCorrectCdRelList = caTypeDAO.getCaTypeCorrectCdRelList(request.getType(), businessUnitList);
        response.setCaTypeCorrectCdRelList(caTypeCorrectCdRelList);
        return response;
    }
    
    public CaTypeCorrectCdRelUpdateSaveResponseDTO updateSaveCaTypeCorrectCdRelRecord(CaTypeCorrectCdRelUpdateSaveRequestDTO request) {
        CaTypeCorrectCdRelUpdateSaveResponseDTO response = new CaTypeCorrectCdRelUpdateSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getCaTypeCorrectCdRelRecord().getBusinessUnit());
        CaTypeCaCdRel newCaTypeCorrectCdRelRecord = new CaTypeCaCdRel();
        String[] excluded = {"correctLongDesc"};
        BeanUtils.copyProperties(request.getCaTypeCorrectCdRelRecord(), newCaTypeCorrectCdRelRecord, excluded);
        GCaCode caCodeData = correctiveActionDAO.getCaCodeDataByModuleName(request.getCaTypeCorrectCdRelRecord().getCorrectCode(), businessUnits, "CA");
        if(isNull(caCodeData)){
            response.setMessage("ENTER_VALID_CORRECTIVE_ACTION_CODE");
            return response;
        }
        if(request.isIsNew()) {
            newCaTypeCorrectCdRelRecord.setCaTypeCaCdRelPk(0);
            newCaTypeCorrectCdRelRecord.setBusinessUnit(request.getCaTypeCorrectCdRelRecord().getBusinessUnit());
            if(caTypeDAO.getCaTypeCorrectCdRel(request.getCaTypeCorrectCdRelRecord().getCaType(), request.getCaTypeCorrectCdRelRecord().getCorrectCode(), businessUnits) != null) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_CORRECT_CD_REL");
                return response;
            }
        } else {
            if(!caTypeDAO.verifyCaTypeCorrectCdRelRecord(newCaTypeCorrectCdRelRecord)) {
                response.setMessage("CA_TYPE_CORRECT_CD_REL_NOT_FOUND");
                return response;
            }
            CaTypeCorrectCdRelDTO existingRec = caTypeDAO.getCaTypeCorrectCdRel(newCaTypeCorrectCdRelRecord.getCaType(),
                    newCaTypeCorrectCdRelRecord.getCorrectCode(), businessUnits);
            if (!isNull(existingRec) && utilService.isDuplicateBasedOnPk(existingRec.getCaTypeCaCdRelPk(), newCaTypeCorrectCdRelRecord.getCaTypeCaCdRelPk())) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_CORRECT_CD_REL");
                return response;
            }
        }
        newCaTypeCorrectCdRelRecord.setOrigBusinessUnit(caCodeData.getBusinessUnit());
        caTypeDAO.updateSaveCaTypeCorrectCdRelRecord(newCaTypeCorrectCdRelRecord, request.isIsNew());
        CaTypeCorrectCdRelDTO dto = caTypeDAO.getCaTypeCorrectCdRel(request.getCaTypeCorrectCdRelRecord().getCaType(), request.getCaTypeCorrectCdRelRecord().getCorrectCode(), businessUnits);
        response.setCaTypeCorrectCdRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCaTypeCorrectCdRelRecord(CaTypeCorrectCdRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CaTypeCorrectCdRelDTO dto = caTypeDAO.getCaTypeCorrectCdRel(request.getCaType(), request.getCorrectCode(), businessUnits);
        if (!isNull(dto)) {
            caTypeDAO.deleteCaTypeCorrectCdRelRecord(dto.getCaType(), dto.getCorrectCode(), dto.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_CORRECT_CD_REL_NOT_FOUND");
        }

        return response;
    }
    
    public CaTypeDefectLocRelListResponseDTO getCaTypeDefectLocRelList(CaTypeRequestDTO request) {
        CaTypeDefectLocRelListResponseDTO response = new CaTypeDefectLocRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeDefectLocRelDTO> caTypeDefectLocRelList = caTypeDAO.getCaTypeDefectLocRelList(request.getType(), businessUnitList);
        response.setCaTypeDefectLocRelList(caTypeDefectLocRelList);
        return response;
    }
    
    public CaTypeDefectLocRelUpdateSaveResponseDTO updateSaveCaTypeDefectLocRelRecord(CaTypeDefectLocRelUpdateSaveRequestDTO request) {
        CaTypeDefectLocRelUpdateSaveResponseDTO response = new CaTypeDefectLocRelUpdateSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getCaTypeDefectLocRelRecord().getBusinessUnit());
        CaTypeDefectLocationRel newCaTypeDefectLocRelRecord = new CaTypeDefectLocationRel();
        String[] excluded = {"defectLocDesc"};
        BeanUtils.copyProperties(request.getCaTypeDefectLocRelRecord(), newCaTypeDefectLocRelRecord, excluded);
        GDefectLocation defectLocationData = defectLocationDAO.getGDefectLocationByModuleName(request.getCaTypeDefectLocRelRecord().getDefectLocation(), EnumTypes.MODULE_NAME.CA, businessUnits);
        if(isNull(defectLocationData)){
            response.setMessage("ENTER_VALID_DEFECT_LOCATION_CODE");
            return response;
        }
        if(request.isIsNew()) {
            newCaTypeDefectLocRelRecord.setCaTypeDefectLocRelPk(0);
            newCaTypeDefectLocRelRecord.setBusinessUnit(request.getCaTypeDefectLocRelRecord().getBusinessUnit());
            if(caTypeDAO.getCaTypeDefectLocRel(request.getCaTypeDefectLocRelRecord().getCaType(), request.getCaTypeDefectLocRelRecord().getDefectLocation(), businessUnits) != null) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_DEFECT_LOC_REL");
                return response;
            }
        } else {
            if(!caTypeDAO.verifyCaTypeDefectLocRelRecord(newCaTypeDefectLocRelRecord)) {
                response.setMessage("CA_TYPE_DEFECT_LOC_REL_NOT_FOUND");
                return response;
            }
            CaTypeDefectLocRelDTO existingRec = caTypeDAO.getCaTypeDefectLocRel(newCaTypeDefectLocRelRecord.getCaType(),
                    newCaTypeDefectLocRelRecord.getDefectLocation(), businessUnits);
            if (!isNull(existingRec) && utilService.isDuplicateBasedOnPk(existingRec.getCaTypeDefectLocRelPk(), newCaTypeDefectLocRelRecord.getCaTypeDefectLocRelPk())) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_DEFECT_LOC_REL");
                return response;
            }
        }
        newCaTypeDefectLocRelRecord.setOrigBusinessUnit(defectLocationData.getBusinessUnit());
        caTypeDAO.updateSaveCaTypeDefectLocRelRecord(newCaTypeDefectLocRelRecord, request.isIsNew());
        CaTypeDefectLocRelDTO dto = caTypeDAO.getCaTypeDefectLocRel(request.getCaTypeDefectLocRelRecord().getCaType(), request.getCaTypeDefectLocRelRecord().getDefectLocation(), businessUnits);
        response.setCaTypeDefectLocRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCaTypeDefectLocRelRecord(CaTypeDefectLocRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CaTypeDefectLocRelDTO dto = caTypeDAO.getCaTypeDefectLocRel(request.getCaType(), request.getDefectLocation(), businessUnits);
        if (!isNull(dto)) {
            caTypeDAO.deleteCaTypeDefectLocRelRecord(dto.getCaType(), dto.getDefectLocation(), dto.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_DEFECT_LOC_REL_NOT_FOUND");
        }

        return response;
    }
    
    public CaTypeFactoryCdRelListResponseDTO getCaTypeFactoryCdRelList(CaTypeRequestDTO request) {
        CaTypeFactoryCdRelListResponseDTO response = new CaTypeFactoryCdRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeFactoryCdRelDTO> caTypeFactoryCdRelList = caTypeDAO.getCaTypeFactoryCdRelList(request.getType(), businessUnitList);
        response.setCaTypeFactoryCdRelList(caTypeFactoryCdRelList);
        return response;
    }
    
    public CaTypeFactoryCdRelUpdateSaveResponseDTO updateSaveCaTypeFactoryCdRelRecord(CaTypeFactoryCdRelUpdateSaveRequestDTO request) {
        CaTypeFactoryCdRelUpdateSaveResponseDTO response = new CaTypeFactoryCdRelUpdateSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getCaTypeFactoryCdRelRecord().getBusinessUnit());
        CaTypeFactoryCodeRel newCaTypeFactoryCdRelRecord = new CaTypeFactoryCodeRel();
        String[] excluded = {"factoryDesc"};
        BeanUtils.copyProperties(request.getCaTypeFactoryCdRelRecord(), newCaTypeFactoryCdRelRecord, excluded);
        GFactoryCode factoryCodeData = factoryDAO.getFactoryByModuleName(request.getCaTypeFactoryCdRelRecord().getFactoryCode(), businessUnits, "CA");
        if(isNull(factoryCodeData)){
            response.setMessage("ENTER_VALID_FACTORY_CODE");
            return response;
        }
        if(request.isIsNew()) {
            newCaTypeFactoryCdRelRecord.setCaTypeFactoryCodeRelPk(0);
            newCaTypeFactoryCdRelRecord.setBusinessUnit(request.getCaTypeFactoryCdRelRecord().getBusinessUnit());
            if(caTypeDAO.getCaTypeFactoryCdRel(request.getCaTypeFactoryCdRelRecord().getCaType(), request.getCaTypeFactoryCdRelRecord().getFactoryCode(), businessUnits) != null) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_FACTORY_CD_REL");
                return response;
            }
        } else {
            if(!caTypeDAO.verifyCaTypeFactoryCdRelRecord(newCaTypeFactoryCdRelRecord)) {
                response.setMessage("CA_TYPE_FACTORY_CD_REL_NOT_FOUND");
                return response;
            }
            CaTypeFactoryCdRelDTO existingRec = caTypeDAO.getCaTypeFactoryCdRel(newCaTypeFactoryCdRelRecord.getCaType(),
                    newCaTypeFactoryCdRelRecord.getFactoryCode(), businessUnits);
            if (!isNull(existingRec) && utilService.isDuplicateBasedOnPk(existingRec.getCaTypeFactoryCodeRelPk(), newCaTypeFactoryCdRelRecord.getCaTypeFactoryCodeRelPk())) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_FACTORY_CD_REL");
                return response;
            }
        }
        newCaTypeFactoryCdRelRecord.setOrigBusinessUnit(factoryCodeData.getBusinessUnit());
        caTypeDAO.updateSaveCaTypeFactoryCdRelRecord(newCaTypeFactoryCdRelRecord, request.isIsNew());
        CaTypeFactoryCdRelDTO dto = caTypeDAO.getCaTypeFactoryCdRel(request.getCaTypeFactoryCdRelRecord().getCaType(), request.getCaTypeFactoryCdRelRecord().getFactoryCode(), businessUnits);
        response.setCaTypeFactoryCdRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCaTypeFactoryCdRelRecord(CaTypeFactoryCdRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CaTypeFactoryCdRelDTO dto = caTypeDAO.getCaTypeFactoryCdRel(request.getCaType(), request.getFactoryCode(), businessUnits);
        if (!isNull(dto)) {
            caTypeDAO.deleteCaTypeFactoryCdRelRecord(dto.getCaType(), dto.getFactoryCode(), dto.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_FACTORY_CD_REL_NOT_FOUND");
        }

        return response;
    }
    
    public CaTypeProcessCdRelListResponseDTO getCaTypeProcessCdRelList(CaTypeRequestDTO request) {
        CaTypeProcessCdRelListResponseDTO response = new CaTypeProcessCdRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeProcessCdRelDTO> caTypeProcessCdRelList = caTypeDAO.getCaTypeProcessCdRelList(request.getType(), businessUnitList);
        response.setCaTypeProcessCdRelList(caTypeProcessCdRelList);
        return response;
    }
    
    public CaTypeProcessCdRelUpdateSaveResponseDTO updateSaveCaTypeProcessCdRelRecord(CaTypeProcessCdRelUpdateSaveRequestDTO request) {
        CaTypeProcessCdRelUpdateSaveResponseDTO response = new CaTypeProcessCdRelUpdateSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getCaTypeProcessCdRelRecord().getBusinessUnit());
        CaTypeProcessCdRel newCaTypeProcessCdRelRecord = new CaTypeProcessCdRel();
        String[] excluded = {"processDesc"};
        BeanUtils.copyProperties(request.getCaTypeProcessCdRelRecord(), newCaTypeProcessCdRelRecord, excluded);
        GProcessCodes processCodeData = gProcessCodesDAO.getActiveProcessCode(request.getCaTypeProcessCdRelRecord().getProcessCode(), businessUnits, EnumTypes.MODULE_NAME.CA);
        if(isNull(processCodeData)){
            response.setMessage("PLEASE_ENTER_VALID_PROCESS_CODE");
            return response;
        }
        if(request.isIsNew()) {
            newCaTypeProcessCdRelRecord.setCaTypeProcessCdRelPk(0);
            newCaTypeProcessCdRelRecord.setBusinessUnit(request.getCaTypeProcessCdRelRecord().getBusinessUnit());
            if(caTypeDAO.getCaTypeProcessCdRel(request.getCaTypeProcessCdRelRecord().getCaType(), request.getCaTypeProcessCdRelRecord().getProcessCode(), businessUnits) != null) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_PROCESS_CD_REL");
                return response;
            }
        } else {
            if(!caTypeDAO.verifyCaTypeProcessCdRelRecord(newCaTypeProcessCdRelRecord)) {
                response.setMessage("CA_TYPE_PROCESS_CD_REL_NOT_FOUND");
                return response;
            }
            CaTypeProcessCdRelDTO existingRec = caTypeDAO.getCaTypeProcessCdRel(newCaTypeProcessCdRelRecord.getCaType(),
                    newCaTypeProcessCdRelRecord.getProcessCode(), businessUnits);
            if (!isNull(existingRec) && utilService.isDuplicateBasedOnPk(existingRec.getCaTypeProcessCdRelPk(), newCaTypeProcessCdRelRecord.getCaTypeProcessCdRelPk())) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_PROCESS_CD_REL");
                return response;
            }
        }
        newCaTypeProcessCdRelRecord.setOrigBusinessUnit(processCodeData.getBusinessUnit());
        caTypeDAO.updateSaveCaTypeProcessCdRelRecord(newCaTypeProcessCdRelRecord, request.isIsNew());
        CaTypeProcessCdRelDTO dto = caTypeDAO.getCaTypeProcessCdRel(request.getCaTypeProcessCdRelRecord().getCaType(), request.getCaTypeProcessCdRelRecord().getProcessCode(), businessUnits);
        response.setCaTypeProcessCdRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCaTypeProcessCdRelRecord(CaTypeProcessCdRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CaTypeProcessCdRelDTO dto = caTypeDAO.getCaTypeProcessCdRel(request.getCaType(), request.getProcessCode(), businessUnits);
        if (!isNull(dto)) {
            caTypeDAO.deleteCaTypeProcessCdRelRecord(dto.getCaType(), dto.getProcessCode(), dto.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_PROCESS_CD_REL_NOT_FOUND");
        }

        return response;
    }
    
    public CaTypeStdLnRelListResponseDTO getCaTypeStdLnRelList(CaTypeRequestDTO request) {
        CaTypeStdLnRelListResponseDTO response = new CaTypeStdLnRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeStdLnRelDTO> caTypeStdLnRelList = caTypeDAO.getCaTypeStdLnRelList(request.getType(), businessUnitList);
        response.setCaTypeStdLnRelList(caTypeStdLnRelList);
        return response;
    }
    
    public CaTypeStdLnRelUpdateSaveResponseDTO updateSaveCaTypeStdLnRelRecord(CaTypeStdLnRelUpdateSaveRequestDTO request) {
        CaTypeStdLnRelUpdateSaveResponseDTO response = new CaTypeStdLnRelUpdateSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getCaTypeStdLnRelRecord().getBusinessUnit());
        CaTypeStdLnRel newCaTypeStdLnRelRecord = new CaTypeStdLnRel();
        String[] excluded = {"standMessMtsn", "attachmentGrp", "attachmentGrpTemplate"};
        BeanUtils.copyProperties(request.getCaTypeStdLnRelRecord(), newCaTypeStdLnRelRecord, excluded);
        if(request.isIsNew()) {
            newCaTypeStdLnRelRecord.setCaTypeStdLnRelPk(0);
            newCaTypeStdLnRelRecord.setBusinessUnit(request.getCaTypeStdLnRelRecord().getBusinessUnit());
            if(caTypeDAO.getCaTypeStdLnRel(request.getCaTypeStdLnRelRecord().getCaType(), request.getCaTypeStdLnRelRecord().getMessagenum(), businessUnits) != null) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_STD_LN_REL");
                return response;
            }
        } else {
            CaTypeStdLnRelDTO existingRecord = caTypeDAO.getCaTypeStdLnRel(request.getCaTypeStdLnRelRecord().getCaType(), request.getCaTypeStdLnRelRecord().getMessagenum(), businessUnits);
            if( existingRecord != null && existingRecord.getCaTypeStdLnRelPk() != request.getCaTypeStdLnRelRecord().getCaTypeStdLnRelPk()) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_STD_LN_REL");
                return response;
            }
            if(!caTypeDAO.verifyCaTypeStdLnRelRecord(newCaTypeStdLnRelRecord)) {
                response.setMessage("CA_TYPE_STD_LN_REL_NOT_FOUND");
                return response;
            }
        }
        caTypeDAO.updateSaveCaTypeStdLnRelRecord(newCaTypeStdLnRelRecord, request.isIsNew());
        CaTypeStdLnRelDTO dto = caTypeDAO.getCaTypeStdLnRel(request.getCaTypeStdLnRelRecord().getCaType(), request.getCaTypeStdLnRelRecord().getMessagenum(), businessUnits);
        response.setCaTypeStdLnRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCaTypeStdLnRelRecord(CaTypeStdLnRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CaTypeStdLnRelDTO dto = caTypeDAO.getCaTypeStdLnRel(request.getCaType(), request.getMessagenum(), businessUnits);
        if (!isNull(dto)) {
            caTypeDAO.deleteCaTypeStdLnRelRecord(dto.getCaType(), dto.getMessagenum(), dto.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_STD_LN_REL_NOT_FOUND");
        }

        return response;
    }
    
    public CaTypeTaskPlanTempRelListResponseDTO getCaTypeTaskPlanTempRelList(CaTypeRequestDTO request) {
        CaTypeTaskPlanTempRelListResponseDTO response = new CaTypeTaskPlanTempRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeTaskPlanTempRelDTO> caTypeTaskPlanTempRelList = caTypeDAO.getCaTypeTaskPlanTempRelList(request.getType(), businessUnitList);
        response.setCaTypeTaskPlanTempRelList(caTypeTaskPlanTempRelList);
        return response;
    }
    
    public CaTypeTaskPlanTempRelUpdateSaveResponseDTO updateSaveCaTypeTaskPlanTempRelRecord(CaTypeTaskPlanTempRelUpdateSaveRequestDTO request) {
        CaTypeTaskPlanTempRelUpdateSaveResponseDTO response = new CaTypeTaskPlanTempRelUpdateSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getCaTypeTaskPlanTempRelRecord().getBusinessUnit());
        CaTypeTaskPlanTemplate newCaTypeTaskPlanTempRelRecord = new CaTypeTaskPlanTemplate();
        String[] excluded = {"templateDesc"};
        BeanUtils.copyProperties(request.getCaTypeTaskPlanTempRelRecord(), newCaTypeTaskPlanTempRelRecord, excluded);
        List<CaTaskPlanTemplateUpper> caTaskPlanTemplateUpperList = correctiveActionDAO.getCaTaskPlanTemplateUpperList(
                Collections.singletonList(newCaTypeTaskPlanTempRelRecord.getTemplateName()), businessUnits);
        if (caTaskPlanTemplateUpperList.isEmpty()) {
            response.setMessage("PLEASE_ENTER_VALID_TASK_PLAN_TEMP");
            return response;
        }
        if(request.isIsNew()) {
            newCaTypeTaskPlanTempRelRecord.setCaTypeTaskPlanTemplatePk(0);
            newCaTypeTaskPlanTempRelRecord.setBusinessUnit(request.getCaTypeTaskPlanTempRelRecord().getBusinessUnit());
            if(caTypeDAO.getCaTypeTaskPlanTempRel(request.getCaTypeTaskPlanTempRelRecord().getCaType(), request.getCaTypeTaskPlanTempRelRecord().getTemplateName(), businessUnits) != null) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_TASK_PLAN_TEMP_REL");
                return response;
            }
        } else {
            if(!caTypeDAO.verifyCaTypeTaskPlanTempRelRecord(newCaTypeTaskPlanTempRelRecord)) {
                response.setMessage("CA_TYPE_TASK_PLAN_TEMP_REL_NOT_FOUND");
                return response;
            }
            CaTypeTaskPlanTempRelDTO existingRec = caTypeDAO.getCaTypeTaskPlanTempRel(newCaTypeTaskPlanTempRelRecord.getCaType(),
                    newCaTypeTaskPlanTempRelRecord.getTemplateName(), businessUnits);
            if (!isNull(existingRec) && utilService.isDuplicateBasedOnPk(existingRec.getCaTypeTaskPlanTemplatePk(), newCaTypeTaskPlanTempRelRecord.getCaTypeTaskPlanTemplatePk())) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_TASK_PLAN_TEMP_REL");
                return response;
            }
        }
        newCaTypeTaskPlanTempRelRecord.setOrigBusinessUnit(caTaskPlanTemplateUpperList.get(0).getBusinessUnit());
        caTypeDAO.updateSaveCaTypeTaskPlanTempRelRecord(newCaTypeTaskPlanTempRelRecord, request.isIsNew());
        CaTypeTaskPlanTempRelDTO dto = caTypeDAO.getCaTypeTaskPlanTempRel(request.getCaTypeTaskPlanTempRelRecord().getCaType(), request.getCaTypeTaskPlanTempRelRecord().getTemplateName(), businessUnits);
        response.setCaTypeTaskPlanTempRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCaTypeTaskPlanTempRelRecord(CaTypeTaskPlanTempRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CaTypeTaskPlanTempRelDTO dto = caTypeDAO.getCaTypeTaskPlanTempRel(request.getCaType(), request.getTemplateName(), businessUnits);
        if (!isNull(dto)) {
            caTypeDAO.deleteCaTypeTaskPlanTempRelRecord(dto.getCaType(), dto.getTemplateName(), dto.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_TASK_PLAN_TEMP_REL_NOT_FOUND");
        }

        return response;
    }
    
    public CaReportTypeRelResponseDTO getCaTypeReportTypeRelList(CaReportTypeRelRequestDTO request) {
        CaReportTypeRelResponseDTO response = new CaReportTypeRelResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<String> typeList = new ArrayList<>();
        if(StringUtils.isNotBlank(request.getType())) {
            typeList.add(request.getType());
        }
        response.setCaTypeReportTypeRelList(caTypeDAO.getCaReportTypeList(businessUnits, typeList));
        return response;
    }
    
    public CaReportTypeRelResponseDTO updateSaveCaReportTypeRelRecord(CaReportTypeRelRequestDTO request) {
        CaReportTypeRelResponseDTO response = new CaReportTypeRelResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeRptTypeRel> rptList = caTypeDAO.getCaReportTypeList(businessUnits, request.getCaTypeReportTypeRelRecord().getCaType(), request.getCaTypeReportTypeRelRecord().getCaRptType());
        if(rptList.size() == 0){
            CaProcessReportFullDTO caProcessReportFullDTO = correctiveActionDAO.getCaProcessReport(
                    request.getCaTypeReportTypeRelRecord().getCaRptType(), businessUnits);
            request.getCaTypeReportTypeRelRecord().setOrigBusinessUnit(caProcessReportFullDTO.getBusinessUnit());
            if(request.isIsNew()){
                caTypeDAO.saveObject(request.getCaTypeReportTypeRelRecord());
            } else {
                caTypeDAO.saveOrUpdate(request.getCaTypeReportTypeRelRecord());
            }
            response.setCaTypeReportTypeRelRecord(caTypeDAO.getCaReportType(businessUnits, request.getCaTypeReportTypeRelRecord().getCaType(), request.getCaTypeReportTypeRelRecord().getCaRptType()));
        } else {
            response.setMessage("DUPLICATE_REPORT_TYPE_RELATION");
        }
        return response;
    }
    
    public CaReportTypeRelResponseDTO deleteCaTypeReportTypeRelRecord(CaReportTypeRelRequestDTO request) {
        CaReportTypeRelResponseDTO response = new CaReportTypeRelResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeRptTypeRel> rptList = caTypeDAO.getCaReportTypeList(businessUnits, request.getType(), request.getCaRptType());
        if(rptList.size() == 1){
            caTypeDAO.deleteObject(rptList.get(0));
        } else {
            response.setMessage("INVALID_PROCESS_REPORT_TYPE");
        }
        return response;
    }
    
    public CaReportTypeRelResponseDTO getCaReportTypeList(CaReportTypeRelRequestDTO request) {
        CaReportTypeRelResponseDTO response = new CaReportTypeRelResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setCaReportTypeList(caTypeDAO.getCaProcessReport(businessUnitList));
        return response;
    }

    public void deleteCaTypeRelations(String caType, String businessUnit) {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(businessUnit);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", CaApprovals.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", CaTypeCategoryCdRel.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", CaTypeCcCdRel.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", CaTypeCaCdRel.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", CaTypeDefectLocationRel.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", CaTypeFactoryCodeRel.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", CaTypeProcessCdRel.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", CaTypeStdLnRel.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", CaTypeTaskPlanTemplate.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", CaTypeRptTypeRel.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", GSecToCaType.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", AmTypeCaTypeRel.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", ChTypeCaTypeRel.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", CmTypeCaTypeRel.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", FmeTypeCaTypeRel.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", NcTypeCaTypeRel.class);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caType, "caType", RskTypeCaTypeRel.class);
    }
}
