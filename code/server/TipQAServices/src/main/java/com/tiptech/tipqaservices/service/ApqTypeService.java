// LINT_TAG 45629C593CD0A1C53FA6C3A3F1AAE7327218DD5DF92703B4248EB777A3D3E8D1
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ApqProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GTaskPlanTemplateDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.ApqApprovals;
import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlanTmplt;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GSecToApqType;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.dto.ApqProcessReportTypeRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqProcessReportTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqProcessReportTypeRelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqProcessReportTypeRelSaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.ApqTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.dto.ApqTypeTaskPlanTempRelUpdateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.ApqTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeHistResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeTaskPlanTempRelListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeTaskPlanTempRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypesForReportResponseDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "ApqTypeService")
@Scope("singleton")
public class ApqTypeService {

    final static Logger logger = LogManager.getLogger(ApqTypeService.class);

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private ApqTypeDAO apqTypeDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private MemoService memoService;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private UtilService utilService;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    private GTaskPlanTemplateDAO gTaskPlanTemplateDAO;

    @Autowired
    private ApqProcessReportDAO apqProcessReportDAO;

    @Autowired
    private DMDocumentService dmDocumentService;

    public ApqTypeResponseDTO getApqTypeList(BaseRequestDTO request) {
        ApqTypeResponseDTO response = new ApqTypeResponseDTO();
        List<String> businessUnitList;
        if ("T".equals(userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint())) {
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<ApqType> apqTypeList = apqTypeDAO.getApqTypeList(businessUnitList);
        response.setApqTypeList(apqTypeList);
        return response;
    }

    public ApqTypeResponseDTO getApqTypesToCreate(BaseRequestDTO request) {
        ApqTypeResponseDTO response = new ApqTypeResponseDTO();

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        List<String> apqTypesCreate = securityDAO.getUserAPQTypesCreate(request.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
        //Update the allow deny map in userInfo
        allowDenyMap.put("APQTypesCreate", apqTypesCreate);
        if(apqTypesCreate.size() > 0) {
            List<ApqType> apqTypes = apqTypeDAO.getApqTypeList(apqTypesCreate, businessUnitList);
            response.setApqTypeList(apqTypes);
        }
        return response;
    }


    public ApqTypeHistListResponseDTO getApqTypeHistList(ApqTypeRequestDTO request) {
        ApqTypeHistListResponseDTO response = new ApqTypeHistListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<ApqTypeHist> apqTypeHistList = apqTypeDAO.getApqTypeHistList(request.getType(), businessUnitList);
        response.setApqTypeHistList(apqTypeHistList);
        return response;
    }

    public ApqTypeSaveOrUpdateResponseDTO saveOrUpdateApqType(ApqTypeSaveOrUpdateRequestDTO request) {
        ApqTypeSaveOrUpdateResponseDTO response = new ApqTypeSaveOrUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getApqType().getBusinessUnit());
        ApqType existingRecord = apqTypeDAO.getApqType(request.getApqType().getType(), businessUnitList);
        if(!isNull(existingRecord) && request.isIsNew()) {
            response.setMessage("DUPLICATE_APQ_TYPE");
            return response;
        }
        ApqType apqType = new ApqType();
        if (request.isIsNew()) {
            ApqTypeHist apqTypeHist = apqTypeDAO.getApqTypeHistMaxTypeRev(request.getApqType().getType(), businessUnitList);
            if (request.getUseHistory() == null) {
                if (!isNull(apqTypeHist) && isNull(existingRecord)) {
                    response.setMessage("DUPLICATE_APQ_TYPE_USE_HISTORY");
                    return response;
                }
                BeanUtils.copyProperties(request.getApqType(), apqType);
            }
            else {
                if(!isNull(apqTypeHist) && isNull(existingRecord)){
                    String[] excluded = {"apqTypePk"};
                    existingRecord = new ApqType();
                    BeanUtils.copyProperties(apqTypeHist, existingRecord, excluded);
                }
                if (!request.getUseHistory()) {
                    BeanUtils.copyProperties(request.getApqType(), apqType);
                    apqType.setTypeRev(existingRecord.getTypeRev());
                } else {
                    BeanUtils.copyProperties(existingRecord, apqType);
                }
            }
        } else if (!isNull(existingRecord)) {
            BeanUtils.copyProperties(existingRecord, apqType);
            BeanUtils.copyProperties(request.getApqType(), apqType);
        } else {
            response.setMessage("APQ_TYPE_NOT_FOUND");
            return response;
        }
        Date now = dateUtils.getCurrentUTCDate();
        apqType.setDateModified(now);
        apqType.setWhoModified(userInfo.getLoginId());
        apqType.setTypeRev(apqType.getTypeRev() + 1);

        if (!isNull(apqType.getNextRunDate())
                && (isNull(existingRecord) || isNull(existingRecord.getNextRunDate()) ||
                (!existingRecord.getNextRunDate().equals(apqType.getNextRunDate()) &&
                        DateUtils.addDay(existingRecord.getNextRunDate(), -1).equals(apqType.getNextRunDate())))) {
            Calendar calNextRunDate = Calendar.getInstance();
            calNextRunDate.setTime(now);
            Calendar calTime = Calendar.getInstance();
            calTime.setTime(apqType.getNextRunDate());

            calNextRunDate.set(Calendar.HOUR, calTime.get(Calendar.HOUR));
            calNextRunDate.set(Calendar.MINUTE, calTime.get(Calendar.MINUTE));
            calNextRunDate.set(Calendar.SECOND, 0);
            calNextRunDate.set(Calendar.MILLISECOND,0);
            apqType.setNextRunDate(calNextRunDate.getTime());
        }

        if (request.isIsCommentsUpdated()) {
            apqType.setCommentsMtsn(memoService.saveMemo("APQ", apqType.getBusinessUnit(), request.getComments(), apqType.getCommentsMtsn()));
            // TODO: Update memo hist ?
        }
        apqTypeDAO.saveOrUpdateApqType(apqType, request.isIsNew());
        if (request.getUseHistory()) {
            DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(apqType.getAttachmentGrp(), "APQ",
                    apqType.getBusinessUnit(), "A", false);
            dmDocumentService.deleteOrReactivateDmWhereUsedList(List.of(dmWhereUsedDTO));
        }
        response.setApqType(apqType);
        return response;
    }

    public BaseDTO deleteApqType(ApqTypeRequestDTO request) {
        BaseDTO response = new BaseDTO();
        ApqType apqType = apqTypeDAO.getApqType(request.getType(), request.getBusinessUnit());
        if (isNull(apqType)) {
            response.setMessage("APQ_TYPE_NOT_FOUND");
        } else {
            deleteApqTypeRelations(request.getType(), request.getBusinessUnit());
            apqTypeDAO.deleteObject(apqType);
            DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(apqType.getAttachmentGrp(), "APQ",
                    apqType.getBusinessUnit(), "I", false);
            dmDocumentService.deleteOrReactivateDmWhereUsedList(List.of(dmWhereUsedDTO));
        }
        return response;
    }

    public ApqTypeApprGroupRelListResponseDTO getApqTypeApprGroupRelList(ApqTypeRequestDTO request) {
        ApqTypeApprGroupRelListResponseDTO response = new ApqTypeApprGroupRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<ApqTypeApprGroupRelDTO> apqTypeApprGroupRelList = apqTypeDAO.getApqTypeApprGroupRelList(request.getType(), businessUnitList);
        response.setApqTypeApprGroupRelList(apqTypeApprGroupRelList);
        return response;
    }

    public ApqTypeApprGroupRelUpdateSaveResponseDTO updateSaveApqApprGroupRelRecord(ApqTypeApprGroupRelUpdateSaveRequestDTO request) {
      ApqTypeApprGroupRelUpdateSaveResponseDTO response = new ApqTypeApprGroupRelUpdateSaveResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getApqTypeApprGroupRelRecord().getBusinessUnit());
        ApqApprovals approvalRecord = new ApqApprovals();
        BeanUtils.copyProperties(request.getApqTypeApprGroupRelRecord(), approvalRecord);
        GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(businessUnitList, request.getApqTypeApprGroupRelRecord().getGroupId());
        if (isNull(gApprGroups)) {
            response.setMessage("PLEASE_ENTER_VALID_APPROVAL_GROUP");
            return response;
        }
        ApqApprovals existingRecord = apqTypeDAO.getApqTypeApprGroupRel(request.getApqTypeApprGroupRelRecord().getApqType(), request.getApqTypeApprGroupRelRecord().getGroupId(), businessUnitList);
        if (approvalRecord.getApqApprovalsPk() == 0) {
            if (!isNull(existingRecord)) {
                response.setMessage("DUPLICATE_APQ_TYPE_TO_APPR_GROUP_REL");
                return response;
            }
        } else if (isNull(apqTypeDAO.getApqApprovalsByPk(approvalRecord.getApqApprovalsPk()))) {
            response.setMessage("APQ_TYPE_APPR_GROUP_REL_NOT_FOUND");
            return response;
        }
        if (!isNull(existingRecord) && utilService.isDuplicateBasedOnPk(existingRecord.getApqApprovalsPk(), approvalRecord.getApqApprovalsPk())) {
            response.setMessage("DUPLICATE_APQ_TYPE_TO_APPR_GROUP_REL");
            return response;
        }
        approvalRecord.setOrigBusinessUnit(gApprGroups.getBusinessUnit());
        Date now = dateUtils.getCurrentUTCDate();
        approvalRecord.setDateModified(now);
        approvalRecord.setWhoModified(userInfo.getLoginId());
        apqTypeDAO.saveOrUpdate(approvalRecord);
        ApqTypeApprGroupRelDTO dto = apqTypeDAO.getApqTypeApprGroupRelWithDetail(request.getApqTypeApprGroupRelRecord().getApqType(), request.getApqTypeApprGroupRelRecord().getGroupId(), businessUnitList);
        response.setApqTypeApprGroupRelRecord(dto);
        return response;
    }

    public BaseDTO deleteApqTypeApprGroupRelRecord(ApqTypeApprGroupRelUpdateSaveRequestDTO request) {
        BaseDTO response = new BaseDTO();
        ApqApprovals apqApprovals = apqTypeDAO.getApqApprovalsByPk(request.getApqTypeApprGroupRelRecord().getApqApprovalsPk());
        if (isNull(apqApprovals)) {
            response.setMessage("APQ_TYPE_APPR_GROUP_REL_NOT_FOUND");
        } else {
            apqTypeDAO.deleteObject(apqApprovals);
        }
        return response;
    }

    public ApqProcessReportTypeRelListResponseDTO getApqTypeReportTypeRelList(ApqProcessReportTypeRelListRequestDTO request) {
        ApqProcessReportTypeRelListResponseDTO response = new ApqProcessReportTypeRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setApqTypeReportTypeRelList(apqTypeDAO.getApqTypeReportTypeRelList(request.getApqRptType(), businessUnitList));
        return response;
    }

    public ApqProcessReportTypeRelSaveUpdateResponseDTO updateSaveApqReportTypeRelRecord(ApqProcessReportTypeRelSaveUpdateRequestDTO request) {
        ApqProcessReportTypeRelSaveUpdateResponseDTO response = new ApqProcessReportTypeRelSaveUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        ApqTypeRptTypeRel existingRecord = apqTypeDAO.getApqReportType(request.getApqTypeReportTypeRelRecord().getApqType(), request.getApqTypeReportTypeRelRecord().getApqRptType(), businessUnitList);
        if (existingRecord != null && existingRecord.getApqTypeRptTypeRelPk() != request.getApqTypeReportTypeRelRecord().getApqTypeRptTypeRelPk()){
            //When user changes report type of existing relation and then changes it back to previous report type and saves it, then application shouldn't show duplicate warning message
            //For this reason primary key comparison is added here
            response.setMessage("DUPLICATE_REPORT_TYPE_RELATION");
            return response;
        }
        ApqProcessReport apqProcessReport = apqProcessReportDAO.getApqProcessReportRecordData(request.getApqTypeReportTypeRelRecord().getApqRptType(), businessUnitList);
        request.getApqTypeReportTypeRelRecord().setOrigBusinessUnit(apqProcessReport.getBusinessUnit());
        apqTypeDAO.saveOrUpdate(request.getApqTypeReportTypeRelRecord());
        response.setApqTypeReportTypeRelRecord(apqTypeDAO.getApqReportType(request.getApqTypeReportTypeRelRecord().getApqType(), request.getApqTypeReportTypeRelRecord().getApqRptType(), businessUnitList));
        return response;
    }

    public BaseDTO deleteApqTypeReportTypeRelRecord(ApqProcessReportTypeRelSaveUpdateRequestDTO request) {
        BaseDTO response = new BaseDTO();
        ApqTypeRptTypeRel apqTypeRpt = apqTypeDAO.getApqReportTypeByPk(request.getApqTypeReportTypeRelRecord().getApqTypeRptTypeRelPk());
        if (isNull(apqTypeRpt)) {
            response.setMessage("INVALID_PROCESS_REPORT_TYPE");
        } else {
            apqTypeDAO.deleteObject(apqTypeRpt);
        }
        return response;
    }

    public ApqTypeTaskPlanTempRelListResponseDTO getApqTypeTaskPlanTempRelList(ApqTypeRequestDTO request) {
        ApqTypeTaskPlanTempRelListResponseDTO response = new ApqTypeTaskPlanTempRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<ApqTypeTaskPlanTempRelDTO> apqTypeTaskPlanTempRelList = apqTypeDAO.getApqTypeTaskPlanTempRelList(request.getType(), businessUnitList);
        response.setApqTypeTaskPlanTempRelList(apqTypeTaskPlanTempRelList);
        return response;
    }

    public ApqTypeTaskPlanTempRelUpdateSaveResponseDTO updateSaveApqTypeTaskPlanTempRelRecord(ApqTypeTaskPlanTempRelUpdateSaveRequestDTO request) {
        ApqTypeTaskPlanTempRelUpdateSaveResponseDTO response = new ApqTypeTaskPlanTempRelUpdateSaveResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getApqTypeTaskPlanTempRelRecord().getBusinessUnit());
        ApqTaskPlanTmplt newRecord = new ApqTaskPlanTmplt();
        BeanUtils.copyProperties(request.getApqTypeTaskPlanTempRelRecord(), newRecord);
        ApqTaskPlanTmplt existingRecord = apqTypeDAO.getApqTypeTaskPlanTempRel(request.getApqTypeTaskPlanTempRelRecord().getApqType(), request.getApqTypeTaskPlanTempRelRecord().getTemplateName(), businessUnitList);
        if (request.getApqTypeTaskPlanTempRelRecord().getApqTypeTaskPlanTmpltPk() == 0) {
            if (existingRecord != null) {
                response.setMessage("DUPLICATE_APQ_TYPE_TO_TASK_PLAN_TEMP_REL");
                return response;
            }
        } else if (isNull(apqTypeDAO.getTaskPlanTmpltByPk(newRecord.getApqTypeTaskPlanTmpltPk()))) {
            response.setMessage("APQ_TYPE_TASK_PLAN_TEMP_REL_NOT_FOUND");
            return response;
        }
        if (!isNull(existingRecord) && utilService.isDuplicateBasedOnPk(existingRecord.getApqTypeTaskPlanTmpltPk(), newRecord.getApqTypeTaskPlanTmpltPk())) {
            response.setMessage("DUPLICATE_APQ_TYPE_TO_TASK_PLAN_TEMP_REL");
            return response;
        }
        GTaskPlanTemplateUpper gTaskPlanTemplateUpper = gTaskPlanTemplateDAO.getGTaskPlanTemplate(businessUnitList, newRecord.getTemplateName(), 0, "A");
        if (isNull(gTaskPlanTemplateUpper)) {
            response.setMessage("PLEASE_ENTER_VALID_TASK_PLAN_TEMP");
            return response;
        }
        newRecord.setOrigBusinessUnit(gTaskPlanTemplateUpper.getBusinessUnit());
        apqTypeDAO.saveOrUpdate(newRecord);
        ApqTypeTaskPlanTempRelDTO dto = apqTypeDAO.getApqTypeTaskPlanTempRelWithDetail(request.getApqTypeTaskPlanTempRelRecord().getApqType(), request.getApqTypeTaskPlanTempRelRecord().getTemplateName(), businessUnitList);
        response.setApqTypeTaskPlanTempRelRecord(dto);
        return response;
    }

    public BaseDTO deleteApqTypeTaskPlanTempRelRecord(ApqTypeTaskPlanTempRelUpdateSaveRequestDTO request) {
        BaseDTO response = new BaseDTO();
        ApqTaskPlanTmplt apqTaskPlanTmplt = apqTypeDAO.getTaskPlanTmpltByPk(request.getApqTypeTaskPlanTempRelRecord().getApqTypeTaskPlanTmpltPk());
        if (isNull(apqTaskPlanTmplt)) {
            response.setMessage("INVALID_PROCESS_REPORT_TYPE");
        } else {
            apqTypeDAO.deleteObject(apqTaskPlanTmplt);
        }
        return response;
    }

    public ApqTypeHistResponseDTO getApqTypeHist(ApqTypeRequestDTO request) {
        ApqTypeHistResponseDTO response = new ApqTypeHistResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        ApqTypeHist apqTypeHist = apqTypeDAO.getApqTypeHist(request.getType(), request.getTypeRev(), businessUnitList);
        response.setApqTypeHist(apqTypeHist);
        return response;
    }

    public ApqTypesForReportResponseDTO getApqTypesForReport(BaseRequestDTO request) {
        ApqTypesForReportResponseDTO response = new ApqTypesForReportResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());

        List<String> allowedAQPTypes = utilService.getViewAllowedTypeList("APQTypesView");
        List<ApqType> activeApqTypeRecords = null;
        if(utilService.isSupplierRestricted()) {
            activeApqTypeRecords = apqTypeDAO.getApqTypeList(allowedAQPTypes, businessUnitList);
        } else {
            activeApqTypeRecords = apqTypeDAO.getApqTypeList(businessUnitList);
        }
        List<String> activeApqTypes = activeApqTypeRecords.stream().map(ApqType::getType).distinct().sorted().collect(Collectors.toList());
        response.setActiveApqTypes(activeApqTypes);
        List<String> allApqTypes = null;
        if(utilService.isSupplierRestricted()) {
            allApqTypes = apqTypeDAO.getAllApqTypeHist(businessUnitList, allowedAQPTypes);
        } else {
            allApqTypes = apqTypeDAO.getAllApqTypeHist(businessUnitList);
        }
        response.setAllApqTypes(allApqTypes);

        return response;
    }

    public void deleteApqTypeRelations(String apqType, String businessUnit) {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(businessUnit);
        apqTypeDAO.deleteApqTypeRelations(businessUnitList, apqType, "apqType", ApqApprovals.class);
        apqTypeDAO.deleteApqTypeRelations(businessUnitList, apqType, "apqType", ApqTaskPlanTmplt.class);
        apqTypeDAO.deleteApqTypeRelations(businessUnitList, apqType, "apqType", ApqTypeRptTypeRel.class);
        apqTypeDAO.deleteApqTypeRelations(businessUnitList, apqType, "apqType", GSecToApqType.class);
    }
}
