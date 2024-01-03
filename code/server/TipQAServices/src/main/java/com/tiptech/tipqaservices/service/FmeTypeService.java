// LINT_TAG 882BD9A5894823011A5E6E30AFCF8E8B82200C0652EF758746D54EE230FD4D33
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.FmeProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.FmeTypeDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.FmeApprovals;
import com.tiptech.tipqadatamodel.domain.FmeProcessReport;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.FmeType;
import com.tiptech.tipqadatamodel.domain.FmeTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.FmeTypeHist;
import com.tiptech.tipqadatamodel.domain.FmeTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GSecToFmeType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeCaTypeRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeCaTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeCaTypeRelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeCaTypeRelSaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeProcessReportTypeRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeProcessReportTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeProcessReportTypeRelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeProcessReportTypeRelSaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.FmeTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeTypeCaRelationResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.FmeTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTypeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTypeHistResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTypeRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTypeResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTypesForReportResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "FmeTypeService")
@Scope("singleton")
public class FmeTypeService {

    final static Logger logger = LogManager.getLogger(FmeTypeService.class);

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private FmeTypeDAO fmeTypeDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private MemoService memoService;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private CaTypeDAO caTypeDAO;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    private UtilService utilService;

    @Autowired
    FmeProcessReportDAO fmeProcessReportDAO;

    @Autowired
    private DMDocumentService dmDocumentService;

    public FmeTypeResponseDTO getFmeTypeList(BaseRequestDTO request) {
        FmeTypeResponseDTO response = new FmeTypeResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<FmeType> fmeTypeList = fmeTypeDAO.getFmeTypeList(businessUnitList);
        response.setFmeTypeList(fmeTypeList);
        return response;
    }

    public FmeTypeResponseDTO getFmeTypesToCreate(BaseRequestDTO request) {
        FmeTypeResponseDTO response = new FmeTypeResponseDTO();

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        List<String> fmeTypesCreate = securityDAO.getUserFMETypesCreate(request.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
        //Update the allow deny map in userInfo
        allowDenyMap.put("FMETypesCreate", fmeTypesCreate);

        List<FmeType> fmeTypes = fmeTypeDAO.getFmeTypeList(fmeTypesCreate, businessUnitList);
        response.setFmeTypeList(fmeTypes);
        return response;
    }


    public FmeTypeHistListResponseDTO getFmeTypeHistList(FmeTypeRequestDTO request) {
        FmeTypeHistListResponseDTO response = new FmeTypeHistListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<FmeTypeHist> fmeTypeHistList = fmeTypeDAO.getFmeTypeHistList(request.getType(), businessUnitList);
        response.setFmeTypeHistList(fmeTypeHistList);
        return response;
    }

    public FmeTypeSaveOrUpdateResponseDTO saveOrUpdateFmeType(FmeTypeSaveOrUpdateRequestDTO request) {
        FmeTypeSaveOrUpdateResponseDTO response = new FmeTypeSaveOrUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getFmeType().getBusinessUnit());
        FmeType existingRecord = fmeTypeDAO.getFmeType(request.getFmeType().getType(), businessUnitList);
        FmeType fmeType = new FmeType();
        if (request.isIsNew()) {
            if (!isNull(existingRecord)) {
                response.setMessage("DUPLICATE_FME_TYPE");
                return response;
            } else {
                List<String> justThisBU = new ArrayList<>();
                justThisBU.add(request.getFmeType().getBusinessUnit());
                List<FmeTypeHist> oldRecords = fmeTypeDAO.getFmeTypeHistList(request.getFmeType().getType(), justThisBU);
                if (!oldRecords.isEmpty()) {
                    if (!oldRecords.get(0).getBusinessUnit().equals(userInfo.getBusinessUnit())) {
                        response.setMessage("FME_TYPE_ALREADY_EXISTS_IN_ANOTHER_BU");
                    } else {
                        response.setMessage("FME_TYPE_ALREADY_EXISTS_IN_HISTORY");
                    }
                    return response;
                }
            }
        } else if (!isNull(existingRecord)) {
            BeanUtils.copyProperties(existingRecord, fmeType);
        } else {
            request.setIsNew(true);
        }
        BeanUtils.copyProperties(request.getFmeType(), fmeType);
        Date now = dateUtils.getCurrentUTCDate();
        fmeType.setDateModified(now);
        fmeType.setWhoModified(userInfo.getLoginId());
        fmeType.setTypeRev(fmeType.getTypeRev() + 1);
        if (request.isIsCommentsUpdated()) {
            fmeType.setCommentsMtsn(memoService.saveMemo("FME", fmeType.getBusinessUnit(), request.getComments(), fmeType.getCommentsMtsn()));
            // TODO: Update memo hist ?
        }
        fmeTypeDAO.saveOrUpdateFmeType(fmeType, request.isIsNew());
        DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(fmeType.getAttachmentGrp(), "FME",
                fmeType.getBusinessUnit(), "A", false);
        dmDocumentService.deleteOrReactivateDmWhereUsedList(List.of(dmWhereUsedDTO));
        response.setFmeType(fmeType);
        return response;
    }

    public BaseDTO deleteFmeType(FmeTypeDeleteRequestDTO request) {
        BaseDTO response = new BaseDTO();
        if (!request.isOverride()) {
            List<String> businessUnits = businessUnitService.getAllChildrenOrParentBusinessUnits(request.getBusinessUnit());
            List<FmeRecord> fmeRecords = fmeTypeDAO.getNonVdNonClsFmeRecordsForFmeType(request.getType(), businessUnits);
            if (fmeRecords.size() > 0) {
                response.setMessage("NON_CLS_NON_VD_FME_RECORDS_BELONG_TO_FME_TYPE");
                return response;
            }
        }
        FmeType fmeType = fmeTypeDAO.getFmeType(request.getType(), request.getBusinessUnit());
        if (isNull(fmeType)) {
            response.setMessage("FME_TYPE_NOT_FOUND");
        } else {
            fmeTypeDAO.deleteObject(fmeType);
            DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(fmeType.getAttachmentGrp(), "FME",
                    fmeType.getBusinessUnit(), "I", false);
            dmDocumentService.deleteOrReactivateDmWhereUsedList(List.of(dmWhereUsedDTO));
            deleteFmeTypeRelations(fmeType.getType(), fmeType.getBusinessUnit());
        }
        return response;
    }

    public FmeTypeApprGroupRelListResponseDTO getFmeTypeApprGroupRelList(FmeTypeRequestDTO request) {
        FmeTypeApprGroupRelListResponseDTO response = new FmeTypeApprGroupRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<FmeTypeApprGroupRelDTO> fmeTypeApprGroupRelList = fmeTypeDAO.getFmeTypeApprGroupRelList(request.getType(), businessUnitList);
        response.setFmeTypeApprGroupRelList(fmeTypeApprGroupRelList);
        return response;
    }

    public FmeTypeApprGroupRelUpdateSaveResponseDTO updateSaveFmeApprGroupRelRecord(FmeTypeApprGroupRelUpdateSaveRequestDTO request) {
      FmeTypeApprGroupRelUpdateSaveResponseDTO response = new FmeTypeApprGroupRelUpdateSaveResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getFmeTypeApprGroupRelRecord().getBusinessUnit());
        FmeApprovals approvalRecord = new FmeApprovals();
        BeanUtils.copyProperties(request.getFmeTypeApprGroupRelRecord(), approvalRecord);
        GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(businessUnitList, request.getFmeTypeApprGroupRelRecord().getGroupId());
        if (isNull(gApprGroups)) {
            response.setMessage("PLEASE_ENTER_VALID_APPROVAL_GROUP");
            return response;
        }
        if (approvalRecord.getFmeApprovalsPk() != 0 && isNull(fmeTypeDAO.getFmeApprovalsByPk(approvalRecord.getFmeApprovalsPk()))) {
            response.setMessage("FME_TYPE_APPR_GROUP_REL_NOT_FOUND");
            return response;
        }
        approvalRecord.setOrigBusinessUnit(gApprGroups.getBusinessUnit());
        Date now = dateUtils.getCurrentUTCDate();
        approvalRecord.setDateModified(now);
        approvalRecord.setWhoModified(userInfo.getLoginId());
        fmeTypeDAO.saveOrUpdate(approvalRecord);
        FmeTypeApprGroupRelDTO dto = fmeTypeDAO.getFmeTypeApprGroupRelWithDetail(request.getFmeTypeApprGroupRelRecord().getFmeType(), request.getFmeTypeApprGroupRelRecord().getGroupId(), businessUnitList);
        response.setFmeTypeApprGroupRelRecord(dto);
        return response;
    }

    public BaseDTO deleteFmeTypeApprGroupRelRecord(FmeTypeApprGroupRelUpdateSaveRequestDTO request) {
        BaseDTO response = new BaseDTO();
        FmeApprovals fmeApprovals = fmeTypeDAO.getFmeApprovalsByPk(request.getFmeTypeApprGroupRelRecord().getFmeApprovalsPk());
        if (isNull(fmeApprovals)) {
            response.setMessage("FME_TYPE_APPR_GROUP_REL_NOT_FOUND");
        } else {
            fmeTypeDAO.deleteObject(fmeApprovals);
        }
        return response;
    }

    public FmeProcessReportTypeRelListResponseDTO getFmeTypeReportTypeRelList(FmeProcessReportTypeRelListRequestDTO request) {
        FmeProcessReportTypeRelListResponseDTO response = new FmeProcessReportTypeRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setFmeTypeReportTypeRelList(fmeTypeDAO.getFmeTypeReportTypeRelList(request.getFmeRptType(), businessUnitList));
        return response;
    }

    public FmeProcessReportTypeRelSaveUpdateResponseDTO updateSaveFmeReportTypeRelRecord(FmeProcessReportTypeRelSaveUpdateRequestDTO request) {
        FmeProcessReportTypeRelSaveUpdateResponseDTO response = new FmeProcessReportTypeRelSaveUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        FmeTypeRptTypeRel record = request.getFmeTypeReportTypeRelRecord();
        FmeTypeRptTypeRel existingRecord = fmeTypeDAO.getFmeReportType(record.getFmeType(), record.getFmeRptType(), businessUnitList);
        if (existingRecord != null){
            response.setMessage("DUPLICATE");
            return response;
        }
        Date now = dateUtils.getCurrentUTCDate();
        record.setDateModified(now);
        record.setWhoModified(userInfo.getLoginId());
        FmeProcessReport fmeProcessReport = fmeProcessReportDAO.getFmeProcessReportRecordData(record.getFmeRptType(), businessUnitList);
        record.setOrigBusinessUnit(fmeProcessReport.getBusinessUnit());
        fmeTypeDAO.saveOrUpdate(request.getFmeTypeReportTypeRelRecord());
        response.setFmeTypeReportTypeRelRecord(fmeTypeDAO.getFmeReportType(record.getFmeType(), record.getFmeRptType(), businessUnitList));
        return response;
    }

    public BaseDTO deleteFmeTypeReportTypeRelRecord(FmeProcessReportTypeRelSaveUpdateRequestDTO request) {
        BaseDTO response = new BaseDTO();
        FmeTypeRptTypeRel fmeTypeRpt = fmeTypeDAO.getFmeReportTypeByPk(request.getFmeTypeReportTypeRelRecord().getFmeTypeRptTypeRelPk());
        if (isNull(fmeTypeRpt)) {
            response.setMessage("INVALID_PROCESS_REPORT_TYPE");
        } else {
            fmeTypeDAO.deleteObject(fmeTypeRpt);
        }
        return response;
    }

    public FmeCaTypeRelListResponseDTO getFmeTypeCaTypeRelList(FmeCaTypeRelListRequestDTO request) {
        FmeCaTypeRelListResponseDTO response = new FmeCaTypeRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setFmeTypeCaTypeRelList(fmeTypeDAO.getFmeTypeCaTypeRelList(request.getFmeType(), businessUnitList));
        return response;
    }

    public FmeCaTypeRelSaveUpdateResponseDTO updateSaveFmeCaTypeRelRecord(FmeCaTypeRelSaveUpdateRequestDTO request) {
        FmeCaTypeRelSaveUpdateResponseDTO response = new FmeCaTypeRelSaveUpdateResponseDTO();
        List<String> businessUnitList = new ArrayList<String>();
        if("F".equals(userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint())) {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        } else{
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        }
        FmeTypeCaTypeRel record = request.getFmeTypeCaTypeRelRecord();
        FmeTypeCaTypeRel existingRecord = fmeTypeDAO.getFmeCaType(record.getFmeType(), record.getCaType(), businessUnitList);
        if (existingRecord != null){
            response.setMessage("DUPLICATE");
            return response;
        }
        Date now = dateUtils.getCurrentUTCDate();
        record.setDateModified(now);
        record.setWhoModified(userInfo.getLoginId());
        CaType caType = caTypeDAO.getCaType(businessUnitList, record.getCaType());
        record.setOrigBusinessUnit(caType.getBusinessUnit());
        fmeTypeDAO.saveOrUpdate(request.getFmeTypeCaTypeRelRecord());
        response.setFmeTypeCaTypeRelRecord(fmeTypeDAO.getFmeCaType(record.getFmeType(), record.getCaType(), businessUnitList));
        return response;
    }

    public BaseDTO deleteFmeTypeCaTypeRelRecord(FmeCaTypeRelSaveUpdateRequestDTO request) {
        BaseDTO response = new BaseDTO();
        FmeTypeCaTypeRel fmeTypeCa = fmeTypeDAO.getFmeCaTypeByPk(request.getFmeTypeCaTypeRelRecord().getFmeTypeCaTypeRelPk());
        if (isNull(fmeTypeCa)) {
            response.setMessage("FME_TYPE_CA_TYPE_REL_NOT_FOUND");
        } else {
            fmeTypeDAO.deleteObject(fmeTypeCa);
        }
        return response;
    }

//    public FmeTypeTaskPlanTempRelListResponseDTO getFmeTypeTaskPlanTempRelList(FmeTypeRequestDTO request) {
//        FmeTypeTaskPlanTempRelListResponseDTO response = new FmeTypeTaskPlanTempRelListResponseDTO();
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        List<FmeTypeTaskPlanTempRelDTO> fmeTypeTaskPlanTempRelList = fmeTypeDAO.getFmeTypeTaskPlanTempRelList(request.getType(), businessUnitList);
//        response.setFmeTypeTaskPlanTempRelList(fmeTypeTaskPlanTempRelList);
//        return response;
//    }
//
//    public FmeTypeTaskPlanTempRelUpdateSaveResponseDTO updateSaveFmeTypeTaskPlanTempRelRecord(FmeTypeTaskPlanTempRelUpdateSaveRequestDTO request) {
//        FmeTypeTaskPlanTempRelUpdateSaveResponseDTO response = new FmeTypeTaskPlanTempRelUpdateSaveResponseDTO();
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getFmeTypeTaskPlanTempRelRecord().getBusinessUnit());
//        FmeTaskPlanTmplt newRecord = new FmeTaskPlanTmplt();
//        BeanUtils.copyProperties(request.getFmeTypeTaskPlanTempRelRecord(), newRecord);
//        if (request.getFmeTypeTaskPlanTempRelRecord().getFmeTypeTaskPlanTmpltPk() == 0) {
//            FmeTaskPlanTmplt existingRecord = fmeTypeDAO.getFmeTypeTaskPlanTempRel(request.getFmeTypeTaskPlanTempRelRecord().getFmeType(), request.getFmeTypeTaskPlanTempRelRecord().getTemplateName(), businessUnitList);
//            if (existingRecord != null) {
//                response.setMessage("DUPLICATE");
//                return response;
//            }
//        } else if (isNull(fmeTypeDAO.getTaskPlanTmpltByPk(newRecord.getFmeTypeTaskPlanTmpltPk()))) {
//            response.setMessage("FME_TYPE_TASK_PLAN_TEMP_REL_NOT_FOUND");
//            return response;
//        }
//        fmeTypeDAO.saveOrUpdate(newRecord);
//        FmeTypeTaskPlanTempRelDTO dto = fmeTypeDAO.getFmeTypeTaskPlanTempRelWithDetail(request.getFmeTypeTaskPlanTempRelRecord().getFmeType(), request.getFmeTypeTaskPlanTempRelRecord().getTemplateName(), businessUnitList);
//        response.setFmeTypeTaskPlanTempRelRecord(dto);
//        return response;
//    }
//
//    public BaseDTO deleteFmeTypeTaskPlanTempRelRecord(FmeTypeTaskPlanTempRelUpdateSaveRequestDTO request) {
//        BaseDTO response = new BaseDTO();
//        FmeTaskPlanTmplt fmeTaskPlanTmplt = fmeTypeDAO.getTaskPlanTmpltByPk(request.getFmeTypeTaskPlanTempRelRecord().getFmeTypeTaskPlanTmpltPk());
//        if (isNull(fmeTaskPlanTmplt)) {
//            response.setMessage("INVALID_PROCESS_REPORT_TYPE");
//        } else {
//            fmeTypeDAO.deleteObject(fmeTaskPlanTmplt);
//        }
//        return response;
//    }

    public FmeTypeHistResponseDTO getFmeTypeHist(FmeTypeRequestDTO request) {
        FmeTypeHistResponseDTO response = new FmeTypeHistResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        FmeTypeHist fmeTypeHist = fmeTypeDAO.getFmeTypeHist(request.getType(), request.getTypeRev(), businessUnitList);
        response.setFmeTypeHist(fmeTypeHist);
        return response;
    }

    public FmeTypesForReportResponseDTO getFmeTypesForReport(BaseRequestDTO request) {
        FmeTypesForReportResponseDTO response = new FmeTypesForReportResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<String> viewAllowedTypeList = null;
        if(utilService.isSupplierRestricted()){
            viewAllowedTypeList = utilService.getViewAllowedTypeList("FMETypesView");
        }

        List<FmeType> activeFmeTypeRecords = fmeTypeDAO.getFmeTypeList(viewAllowedTypeList, businessUnitList);
        List<String> activeFmeTypes = activeFmeTypeRecords.stream().map(FmeType::getType).distinct().sorted().collect(Collectors.toList());
        response.setActiveFmeTypes(activeFmeTypes);

        List<String> allFmeTypes = fmeTypeDAO.getAllFmeTypeHist(businessUnitList, viewAllowedTypeList);
        response.setAllFmeTypes(allFmeTypes);

        return response;
    }

    public FmeTypeCaRelationResponseDTO getFmeTypeCaRelation(FmeTypeCaRelationRequestDTO request) throws Exception{
        FmeTypeCaRelationResponseDTO response = new FmeTypeCaRelationResponseDTO();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        FmeTypeHist fmeType = fmeTypeDAO.getFmeTypeHist(request.getFmeType(), request.getFmeTypeRev(), businessUnitList);
        if("T".equals(fmeType.getUseFmeTypeToCaTypeRel())) {
            response.setCaRelation(fmeTypeDAO.getFmeTypeCaRelation(businessUnitList, request.getFmeType()));
        } else {
            response.setCaRelation(new ArrayList<>());
        }
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> caTypesToCreate = allowDenyMap.get("CATypesCreate");
        List<CaType> caTypes = caTypeDAO.getCaTypesToCreate(caTypesToCreate, businessUnitList, "");
        Collections.sort(caTypes, (Comparator) (Object o1, Object o2) -> {
            CaType caType1 = (CaType) o1;
            CaType caType2 = (CaType) o2;
            return (caType1.getType().compareTo(caType2.getType()));
        });
        response.setCaTypeList(caTypes);
        return response;
    }
    
    public void deleteFmeTypeRelations(String fmeType, String businessUnit) {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(businessUnit);
        fmeTypeDAO.deleteFmeTypeRelations(businessUnitList, fmeType, "fmeType", FmeApprovals.class);
        fmeTypeDAO.deleteFmeTypeRelations(businessUnitList, fmeType, "fmeType", FmeTypeCaTypeRel.class);
        fmeTypeDAO.deleteFmeTypeRelations(businessUnitList, fmeType, "fmeType", FmeTypeRptTypeRel.class);
        fmeTypeDAO.deleteFmeTypeRelations(businessUnitList, fmeType, "fmeType", GSecToFmeType.class);
    }
}
