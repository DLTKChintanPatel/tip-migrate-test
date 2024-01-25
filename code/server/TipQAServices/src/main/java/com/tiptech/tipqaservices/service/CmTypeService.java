// LINT_TAG 6C32DD51D937846A46AC0737CD54574111007FA181F12568433201A42A1781DD
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.CmProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GTaskPlanTemplateDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CmApprovals;
import com.tiptech.tipqadatamodel.domain.CmProcessReport;
import com.tiptech.tipqadatamodel.domain.CmTaskPlanTmplt;
import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.domain.CmTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.domain.CmTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GSecToCmType;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeCaRelationResponseDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.CmTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeCaTypeRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeCaTypeRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeCaTypeRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeReportTypeRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeReportTypeRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeReportTypeRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeTaskPlanTempRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeTaskPlanTempRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeTaskPlanTempRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypesForReportResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "CmTypeService")
@Scope("singleton")
public class CmTypeService {

    final static Logger logger = LogManager.getLogger(CmTypeService.class);

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private CmTypeDAO cmTypeDAO;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private UtilService utilService;
    
    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;
    
    @Autowired
    private GTaskPlanTemplateDAO gTaskPlanTemplateDAO;
    
    @Autowired
    private CaTypeDAO caTypeDAO;
    
    @Autowired
    private CmProcessReportDAO cmProcessReportDAO;
    
    @Autowired
    private MemoService memoService;

    @Autowired
    private UtilDAO utilDAO;

    public CmTypeListResponseDTO getCmTypeList(BaseRequestDTO request) {
        CmTypeListResponseDTO response = new CmTypeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<CmType> cmTypeList = cmTypeDAO.getCmTypeList(businessUnitList);
        response.setCmTypeList(cmTypeList);
        return response;
    }

    public CmTypeHistListResponseDTO getCmTypeHistList(CmTypeRequestDTO request) {
        CmTypeHistListResponseDTO response = new CmTypeHistListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<CmTypeHist> cmTypeHistList = cmTypeDAO.getCmTypeHistList(request.getType(), businessUnitList);
        response.setCmTypeHistList(cmTypeHistList);
        return response;
    }

    public CmTypeSaveOrUpdateResponseDTO saveOrUpdateCmType(CmTypeSaveOrUpdateRequestDTO request) {
        CmTypeSaveOrUpdateResponseDTO response = new CmTypeSaveOrUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getCmType().getBusinessUnit());

        CmType existingCmTypeRecord = cmTypeDAO.getCmType(request.getCmType().getType(), businessUnitList);

        CmType cmType = new CmType();
        if (request.isNewRecord()) {
            if (!isNull(existingCmTypeRecord)) {
                response.setMessage("DUPLICATE_CM_TYPE");
                return response;
            }

            CmTypeHist cmTypeHist = cmTypeDAO.getCmTypeHistByMaxTypeRev(request.getCmType().getType(), businessUnitList);
            if (isNull(cmTypeHist)) {
                BeanUtils.copyProperties(request.getCmType(), cmType);
            } else {
                if (request.getUseHistory() == null) {
                    response.setMessage("DUPLICATE_CM_TYPE_USE_HISTORY");
                    return response;
                } else {
                    if (!request.getUseHistory()) {
                        BeanUtils.copyProperties(request.getCmType(), cmType);
                        cmType.setTypeRev(cmTypeHist.getTypeRev());
                    } else {
                        String[] excluded = {"cmTypePk"};
                        BeanUtils.copyProperties(cmTypeHist, cmType, excluded);
                    }
                }
            }
        } else {
            if (isNull(existingCmTypeRecord)) {
                response.setMessage("CM_TYPE_NOT_FOUND");
                return response;
            } else {
                BeanUtils.copyProperties(existingCmTypeRecord, cmType);
                BeanUtils.copyProperties(request.getCmType(), cmType);
            }
        }

        Date now = dateUtils.getCurrentUTCDate();
        cmType.setDateModified(now);
        cmType.setWhoModified(userInfo.getLoginId());
        cmType.setTypeRev(cmType.getTypeRev() + 1);

        if (cmType.getCmStyle() != null && !cmType.getCmStyle().equals("documentManagementChangeRequest")) {
            cmType.setReqDmNumber("F");
        }

        if (request.isIsCommentsUpdated()) {
            cmType.setCommentsMtsn(memoService.saveMemo("CM", cmType.getBusinessUnit(), request.getComments(), cmType.getCommentsMtsn()));
        }
        cmTypeDAO.saveOrUpdateCmType(cmType, request.isNewRecord());
        response.setCmType(cmType);

        return response;
    }

    public BaseDTO deleteCmType(CmTypeRequestDTO request) {
        BaseDTO response = new BaseDTO();
        CmType cmType = cmTypeDAO.getCmType(request.getType(), Arrays.asList(request.getBusinessUnit()));
        if (cmType == null) {
            response.setMessage("CM_TYPE_NOT_FOUND");
        } else {
            deleteCmTypeRelations(request.getType(), request.getBusinessUnit());
            cmTypeDAO.deleteObject(cmType);
        }
        return response;
    }

    public CmTypeListResponseDTO getCmTypesToCreate(BaseRequestDTO request) {
        CmTypeListResponseDTO response = new CmTypeListResponseDTO();

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        List<String> cmTypesToCreate = securityDAO.getUserCMTypesCreate(request.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
        //Update the allow deny map in userInfo
        allowDenyMap.put("CMTypesCreate", cmTypesToCreate);
        if (cmTypesToCreate.size() > 0) {
            List<CmType> cmTypes = cmTypeDAO.getCmTypeList(cmTypesToCreate, request.getBusinessUnit());
            response.setCmTypeList(cmTypes);
        }
        return response;
    }

    public CmTypeApprGroupRelListResponseDTO getCmTypeApprGroupRelList(CmTypeRequestDTO request) {
        CmTypeApprGroupRelListResponseDTO response = new CmTypeApprGroupRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CmTypeApprGroupRelDTO> cmTypeApprGroupRelList = cmTypeDAO.getCmTypeApprGroupRelList(request.getType(), businessUnitList);
        response.setCmTypeApprGroupRelList(cmTypeApprGroupRelList);
        return response;
    }

    public CmTypeApprGroupRelUpdateSaveResponseDTO updateSaveCmApprGroupRelRecord(CmTypeApprGroupRelUpdateSaveRequestDTO request) {
        CmTypeApprGroupRelUpdateSaveResponseDTO response = new CmTypeApprGroupRelUpdateSaveResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getCmTypeApprGroupRelRecord().getBusinessUnit());
        CmApprovals approvalRecord = new CmApprovals();
        BeanUtils.copyProperties(request.getCmTypeApprGroupRelRecord(), approvalRecord);
        if (approvalRecord.getCmApprovalsPk() == 0) {
            CmApprovals existingRecord = cmTypeDAO.getCmTypeApprGroupRel(approvalRecord.getCmType(), approvalRecord.getGroupId(), businessUnitList);
            if (!isNull(existingRecord)) {
                response.setMessage("DUPLICATE_CM_TYPE_TO_APPR_GROUP_REL");
                return response;
            }
        } else if (isNull(cmTypeDAO.getCmApprovalsByPk(approvalRecord.getCmApprovalsPk()))) {
            response.setMessage("CM_TYPE_APPR_GROUP_REL_NOT_FOUND");
            return response;
        }
        GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(businessUnitList, approvalRecord.getGroupId());
        if (isNull(gApprGroups)) {
            response.setMessage("PLEASE_ENTER_VALID_APPROVAL_GROUP");
            return response;
        }
        CmApprovals existingRec = cmTypeDAO.getCmTypeApprGroupRelWithoutCurrent(approvalRecord.getCmType(), approvalRecord.getGroupId(), approvalRecord.getCmApprovalsPk(), businessUnitList);
        if (!isNull(existingRec)) {
            response.setMessage("DUPLICATE_CM_TYPE_TO_APPR_GROUP_REL");
            return response;
        }
        approvalRecord.setOrigBusinessUnit(gApprGroups.getBusinessUnit());
        Date now = dateUtils.getCurrentUTCDate();
        approvalRecord.setDateModified(now);
        approvalRecord.setWhoModified(utilService.getCurrentLoginId());
        cmTypeDAO.saveOrUpdate(approvalRecord);
        CmTypeApprGroupRelDTO dto = cmTypeDAO.getCmTypeApprGroupRelWithDetail(request.getCmTypeApprGroupRelRecord().getCmType(), request.getCmTypeApprGroupRelRecord().getGroupId(), businessUnitList);
        response.setCmTypeApprGroupRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCmTypeApprGroupRelRecord(CmTypeApprGroupRelUpdateSaveRequestDTO request) {
        BaseDTO response = new BaseDTO();
        CmApprovals cmApprovals = cmTypeDAO.getCmApprovalsByPk(request.getCmTypeApprGroupRelRecord().getCmApprovalsPk());
        if (isNull(cmApprovals)) {
            response.setMessage("CM_TYPE_APPR_GROUP_REL_NOT_FOUND");
        } else {
            cmTypeDAO.deleteObject(cmApprovals);
        }
        return response;
    }

    public CmTypeTaskPlanTempRelListResponseDTO getCmTypeTaskPlanTempRelList(CmTypeRequestDTO request) {
        CmTypeTaskPlanTempRelListResponseDTO response = new CmTypeTaskPlanTempRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CmTypeTaskPlanTempRelDTO> cmTypeTaskPlanTempRelList = cmTypeDAO.getCmTypeTaskPlanTempRelList(request.getType(), businessUnitList);
        response.setCmTypeTaskPlanTempRelList(cmTypeTaskPlanTempRelList);
        return response;
    }

    public CmTypeTaskPlanTempRelUpdateSaveResponseDTO updateSaveCmTaskPlanTempRelRecord(CmTypeTaskPlanTempRelUpdateSaveRequestDTO request) {
        CmTypeTaskPlanTempRelUpdateSaveResponseDTO response = new CmTypeTaskPlanTempRelUpdateSaveResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getCmTypeTaskPlanTempRelRecord().getBusinessUnit());
        CmTaskPlanTmplt cmTaskPlanTmplt = new CmTaskPlanTmplt();
        BeanUtils.copyProperties(request.getCmTypeTaskPlanTempRelRecord(), cmTaskPlanTmplt);
        if (cmTaskPlanTmplt.getCmTypeTaskPlanTmpltPk() == 0) {
            CmTaskPlanTmplt existingRecord = cmTypeDAO.getCmTypeTaskPlanTempRel(cmTaskPlanTmplt.getCmType(), cmTaskPlanTmplt.getTemplateName(), businessUnitList);
            if (!isNull(existingRecord)) {
                response.setMessage("DUPLICATE_CM_TYPE_TO_TASK_PLAN_TEMP_REL");
                return response;
            }
        } else if (isNull(cmTypeDAO.getCmTaskPlanTmpltByPk(cmTaskPlanTmplt.getCmTypeTaskPlanTmpltPk()))) {
            response.setMessage("CM_TYPE_TASK_PLAN_TEMP_REL_NOT_FOUND");
            return response;
        }
        GTaskPlanTemplateUpper gTaskPlanTemplateUpper = gTaskPlanTemplateDAO.getGTaskPlanTemplate(businessUnitList, cmTaskPlanTmplt.getTemplateName(), 0, "A");
        if (isNull(gTaskPlanTemplateUpper)) {
            response.setMessage("PLEASE_ENTER_VALID_TASK_PLAN_TEMP");
            return response;
        }
        CmTaskPlanTmplt existingRec = cmTypeDAO.getCmTypeTaskPlanTempRelWithoutCurrent(cmTaskPlanTmplt.getCmType(), cmTaskPlanTmplt.getTemplateName(), cmTaskPlanTmplt.getCmTypeTaskPlanTmpltPk(), businessUnitList);
        if (!isNull(existingRec)) {
            response.setMessage("DUPLICATE_CM_TYPE_TO_TASK_PLAN_TEMP_REL");
            return response;
        }
        cmTaskPlanTmplt.setOrigBusinessUnit(gTaskPlanTemplateUpper.getBusinessUnit());
        cmTypeDAO.saveOrUpdate(cmTaskPlanTmplt);
        CmTypeTaskPlanTempRelDTO dto = cmTypeDAO.getCmTypeTaskPlanTempRelWithDetail(request.getCmTypeTaskPlanTempRelRecord().getCmType(), request.getCmTypeTaskPlanTempRelRecord().getTemplateName(), businessUnitList);
        response.setCmTypeTaskPlanTempRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCmTypeTaskPlanTempRelRecord(CmTypeTaskPlanTempRelUpdateSaveRequestDTO request) {
        BaseDTO response = new BaseDTO();
        CmTaskPlanTmplt cmTaskPlanTmplt = cmTypeDAO.getCmTaskPlanTmpltByPk(request.getCmTypeTaskPlanTempRelRecord().getCmTypeTaskPlanTmpltPk());
        if (isNull(cmTaskPlanTmplt)) {
            response.setMessage("CM_TYPE_TASK_PLAN_TEMP_REL_NOT_FOUND");
        } else {
            cmTypeDAO.deleteObject(cmTaskPlanTmplt);
        }
        return response;
    }

    public CmTypeReportTypeRelListResponseDTO getCmTypeReportTypeRelList(CmTypeRequestDTO request) {
        CmTypeReportTypeRelListResponseDTO response = new CmTypeReportTypeRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CmTypeRptTypeRel> cmTypeReportTypeRelList = cmTypeDAO.getCmTypeReportTypeRelList(request.getType(), businessUnitList);
        response.setCmTypeReportTypeRelList(cmTypeReportTypeRelList);
        return response;
    }

    public CmTypeReportTypeRelUpdateSaveResponseDTO updateSaveCmReportTypeRelRecord(CmTypeReportTypeRelUpdateSaveRequestDTO request) {
        CmTypeReportTypeRelUpdateSaveResponseDTO response = new CmTypeReportTypeRelUpdateSaveResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getCmTypeReportTypeRelRecord().getBusinessUnit());
        CmTypeRptTypeRel cmTypeRptTypeRel = new CmTypeRptTypeRel();
        BeanUtils.copyProperties(request.getCmTypeReportTypeRelRecord(), cmTypeRptTypeRel);
        if (cmTypeRptTypeRel.getCmTypeRptTypeRelPk() == 0) {
            CmTypeRptTypeRel existingRecord = cmTypeDAO.getCmReportType(cmTypeRptTypeRel.getCmType(), cmTypeRptTypeRel.getCmRptType(), businessUnitList);
            if (!isNull(existingRecord)) {
                response.setMessage("DUPLICATE_CM_TYPE_TO_PROCESS_REPORT_REL");
                return response;
            }
        } else if (isNull(cmTypeDAO.getCmReportTypeByPk(cmTypeRptTypeRel.getCmTypeRptTypeRelPk()))) {
            response.setMessage("CM_TYPE_PROCESS_REPORT_REL_NOT_FOUND");
            return response;
        }
        CmProcessReport cmProcessReport = cmProcessReportDAO.getCmProcessReportRecordData(cmTypeRptTypeRel.getCmRptType(), businessUnitList);
        if (isNull(cmProcessReport)) {
            response.setMessage("PLEASE_ENTER_VALID_PROCESS_REPORT");
            return response;
        }
        CmTypeRptTypeRel existingRec = cmTypeDAO.getCmReportTypeWithoutCurrent(cmTypeRptTypeRel.getCmType(), cmTypeRptTypeRel.getCmRptType(), cmTypeRptTypeRel.getCmTypeRptTypeRelPk(), businessUnitList);
        if (!isNull(existingRec)) {
            response.setMessage("DUPLICATE_CM_TYPE_TO_PROCESS_REPORT_REL");
            return response;
        }
        cmTypeRptTypeRel.setDateModified(dateUtils.getCurrentUTCDate());
        cmTypeRptTypeRel.setWhoModified(utilService.getCurrentLoginId());
        cmTypeRptTypeRel.setOrigBusinessUnit(cmProcessReport.getBusinessUnit());
        cmTypeDAO.saveOrUpdate(cmTypeRptTypeRel);
        response.setCmTypeReportTypeRelRecord(cmTypeDAO.getCmReportType(cmTypeRptTypeRel.getCmType(), cmTypeRptTypeRel.getCmRptType(), businessUnitList));
        return response;
    }

    public BaseDTO deleteCmTypeReportTypeRelRecord(CmTypeReportTypeRelUpdateSaveRequestDTO request) {
        BaseDTO response = new BaseDTO();
        CmTypeRptTypeRel cmTypeRptTypeRel = cmTypeDAO.getCmReportTypeByPk(request.getCmTypeReportTypeRelRecord().getCmTypeRptTypeRelPk());
        if (isNull(cmTypeRptTypeRel)) {
            response.setMessage("CM_TYPE_PROCESS_REPORT_REL_NOT_FOUND");
        } else {
            cmTypeDAO.deleteObject(cmTypeRptTypeRel);
        }
        return response;
    }

    public CmTypeCaTypeRelListResponseDTO getCmTypeCaTypeRelList(CmTypeRequestDTO request) {
        CmTypeCaTypeRelListResponseDTO response = new CmTypeCaTypeRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CmTypeCaTypeRel> cmTypeCaTypeRelList = cmTypeDAO.getCmTypeCaTypeRelList(request.getType(), businessUnitList);
        response.setCmTypeCaTypeRelList(cmTypeCaTypeRelList);
        return response;
    }

    public CmTypeCaTypeRelUpdateSaveResponseDTO updateSaveCmTypeCaTypeRelRecord(CmTypeCaTypeRelUpdateSaveRequestDTO request) {
        CmTypeCaTypeRelUpdateSaveResponseDTO response = new CmTypeCaTypeRelUpdateSaveResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getCmTypeCaTypeRelRecord().getBusinessUnit());
        CmTypeCaTypeRel cmTypeCaTypeRel = new CmTypeCaTypeRel();
        BeanUtils.copyProperties(request.getCmTypeCaTypeRelRecord(), cmTypeCaTypeRel);
        
        if (cmTypeCaTypeRel.getCmTypeCaTypeRelPk() == 0) {
            CmTypeCaTypeRel existingRecord = cmTypeDAO.getCmTypeCaType(cmTypeCaTypeRel.getCmType(), cmTypeCaTypeRel.getCaType(), businessUnitList);
            if (!isNull(existingRecord)) {
                response.setMessage("DUPLICATE_CM_TYPE_TO_CA_TYPE_REL");
                return response;
            }
        } else if (isNull(cmTypeDAO.getCmTypeCaTypeByPk(cmTypeCaTypeRel.getCmTypeCaTypeRelPk()))) {
            response.setMessage("CM_TYPE_CA_TYPE_REL_NOT_FOUND");
            return response;
        }
        CaType caType = caTypeDAO.getCaType(businessUnitList, cmTypeCaTypeRel.getCaType());
        if (isNull(caType)) {
            response.setMessage("PLEASE_ENTER_VALID_CA_TYPE");
            return response;
        }
        CmTypeCaTypeRel existingRec = cmTypeDAO.getCmTypeCaTypeWithoutCurrent(cmTypeCaTypeRel.getCmType(), cmTypeCaTypeRel.getCaType(), cmTypeCaTypeRel.getCmTypeCaTypeRelPk(), businessUnitList);
        if (!isNull(existingRec)) {
            response.setMessage("DUPLICATE_CM_TYPE_TO_CA_TYPE_REL");
            return response;
        }
        cmTypeCaTypeRel.setDateModified(dateUtils.getCurrentUTCDate());
        cmTypeCaTypeRel.setWhoModified(utilService.getCurrentLoginId());
        cmTypeCaTypeRel.setOrigBusinessUnit(caType.getBusinessUnit());
        cmTypeDAO.saveOrUpdate(cmTypeCaTypeRel);
        response.setCmTypeCaTypeRelRecord(cmTypeDAO.getCmTypeCaType(cmTypeCaTypeRel.getCmType(), cmTypeCaTypeRel.getCaType(), businessUnitList));
        return response;
    }

    public BaseDTO deleteCmTypeCaTypeRelRecord(CmTypeCaTypeRelUpdateSaveRequestDTO request) {
        BaseDTO response = new BaseDTO();
        CmTypeCaTypeRel cmTypeCaTypeRel = cmTypeDAO.getCmTypeCaTypeByPk(request.getCmTypeCaTypeRelRecord().getCmTypeCaTypeRelPk());
        if (isNull(cmTypeCaTypeRel)) {
            response.setMessage("CM_TYPE_CA_TYPE_REL_NOT_FOUND");
        } else {
            cmTypeDAO.deleteObject(cmTypeCaTypeRel);
        }
        return response;
    }

    public CmTypeCaRelationResponseDTO getCmTypeCaRelation(CmTypeCaRelationRequestDTO request) throws Exception {
        CmTypeCaRelationResponseDTO response = new CmTypeCaRelationResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CmTypeHist cmType = cmTypeDAO.getCmTypeHistByRevision(request.getCmType(), request.getTypeRev(), buList);

        if ("T".equals(cmType.getUseCmTypeToCaTypeRel())) {
            response.setCaRelation(cmTypeDAO.getCmTypeCaRelation(buList, request.getCmType()));
        } else {
            response.setCaRelation(new ArrayList<>());
        }
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> caTypesToCreate = allowDenyMap.get("CATypesCreate");
        List<CaType> caTypes = caTypeDAO.getCaTypesToCreate(caTypesToCreate, buList, "");
        Collections.sort(caTypes, (Comparator) (Object o1, Object o2) -> {
            CaType caType1 = (CaType) o1;
            CaType caType2 = (CaType) o2;
            return (caType1.getType().compareTo(caType2.getType()));
        });
        response.setCaTypeList(caTypes);
        return response;
    }

    public CmTypesForReportResponseDTO getCmTypesForReport(BaseRequestDTO request) {
        CmTypesForReportResponseDTO response = new CmTypesForReportResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<String> viewAllowedCMTypes = null;
        if(utilService.isSupplierRestricted()) {
            viewAllowedCMTypes = utilService.getViewAllowedTypeList("CMTypesView");
        }
        List<CmType> activeCmTypeRecords = cmTypeDAO.getCmTypes(businessUnitList, viewAllowedCMTypes);
        List<String> activeCmTypes = activeCmTypeRecords.stream()
                .map(CmType::getType)
                .distinct()
                .sorted()
                .collect(Collectors.toList());

        response.setActiveCmTypes(activeCmTypes);

        List<String> allCmTypes = cmTypeDAO.getAllCmTypeHist(businessUnitList, viewAllowedCMTypes);
        response.setAllCmTypes(allCmTypes);

        return response;
    }

    public void deleteCmTypeRelations(String cmType, String businessUnit) {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(businessUnit);

        List<CmApprovals> cmApprovalsList = utilDAO.getRelationData(businessUnitList, cmType, "cmType", CmApprovals.class);
        cmTypeDAO.deleteObjects(cmApprovalsList);

        List<CmTaskPlanTmplt> cmTypeTaskPlanTmpltList = utilDAO.getRelationData(businessUnitList, cmType, "cmType", CmTaskPlanTmplt.class);
        cmTypeDAO.deleteObjects(cmTypeTaskPlanTmpltList);

        List<CmTypeRptTypeRel> cmTypeRptTypeRelList = utilDAO.getRelationData(businessUnitList, cmType, "cmType", CmTypeRptTypeRel.class);
        cmTypeDAO.deleteObjects(cmTypeRptTypeRelList);

        List<CmTypeCaTypeRel> cmTypeCaTypeRelList = utilDAO.getRelationData(businessUnitList, cmType, "cmType", CmTypeCaTypeRel.class);
        cmTypeDAO.deleteObjects(cmTypeCaTypeRelList);

        List<GSecToCmType> gSecToCmTypeList = utilDAO.getRelationData(businessUnitList, cmType, "cmType", GSecToCmType.class);
        cmTypeDAO.deleteObjects(gSecToCmTypeList);
    }

}
