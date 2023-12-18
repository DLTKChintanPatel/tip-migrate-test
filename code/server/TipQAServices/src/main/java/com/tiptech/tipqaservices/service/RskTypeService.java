// LINT_TAG B75263A70ED7AEC3BBEF4CEB005EEF0C16C4C88B249DA7F8BECAE43622AB705B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.RskTypeDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GSecToRskType;
import com.tiptech.tipqadatamodel.domain.RskApprovals;
import com.tiptech.tipqadatamodel.domain.RskPotAreaOfImpact;
import com.tiptech.tipqadatamodel.domain.RskProcessReport;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeHist;
import com.tiptech.tipqadatamodel.domain.RskTypePotAreaOfImpact;
import com.tiptech.tipqadatamodel.domain.RskTypeProcessReportRel;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskCaTypeRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskCaTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskCaTypeRelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskCaTypeRelSaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskProcessReportTypeRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskProcessReportTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeCaRelationResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotAreaOfImpactRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotAreaOfImpactUpdateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeToCaTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypePotAreaOfImpactResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypePotAreaOfImpactUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeRelProcessReportTypeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeRelProcessReportTypeSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeRelProcessReportTypeSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypesForReportResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static java.util.Objects.isNull;

/**
 *
 * @author Selva
 */
@Service(value = "RskTypeService")
@Scope("singleton")
public class RskTypeService {

    final static Logger logger = LogManager.getLogger(RskTypeService.class);

    @Autowired
    private RskTypeDAO rskTypeDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private MemoService memoService;

    @Autowired
    private BusinessUnitService businessUnitService;


    @Autowired
    private SecurityDAO securityDAO;


    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private CaTypeDAO caTypeDAO;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    private UtilService utilService;

    @Autowired
    private DMDocumentService dmDocumentService;


//    @Autowired
//    private BusinessUnitDAO businessUnitDAO;

    public RskTypeResponseDTO getRskTypeList(BaseRequestDTO request) {
        RskTypeResponseDTO response = new RskTypeResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<RskType> rskTypeList = rskTypeDAO.getRskTypeList(businessUnitList);
        response.setRskTypeList(rskTypeList);
        return response;
    }

    public RskTypeResponseDTO getRskTypesToCreate(BaseRequestDTO request) {
        RskTypeResponseDTO response = new RskTypeResponseDTO();

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        List<String> rskTypesCreate = securityDAO.getUserRSKTypesCreate(request.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
        //Update the allow deny map in userInfo
        allowDenyMap.put("RSKTypesCreate", rskTypesCreate);

        List<RskType> rskTypes = rskTypeDAO.getRskTypeList(rskTypesCreate, businessUnitList);
        response.setRskTypeList(rskTypes);
        return response;
    }
    
    public RskTypeHistListResponseDTO getRskTypeHistList(RskTypeRequestDTO request) {
        RskTypeHistListResponseDTO response = new RskTypeHistListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<RskTypeHist> rskTypeHistList = rskTypeDAO.getRskTypeHistList(request.getType(), businessUnitList);
        response.setRskTypeHistList(rskTypeHistList);
        return response;
    }

    public RskTypeSaveOrUpdateResponseDTO saveOrUpdateRskType(RskTypeSaveOrUpdateRequestDTO request) {
        RskTypeSaveOrUpdateResponseDTO response = new RskTypeSaveOrUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getRskType().getBusinessUnit());
        RskType existingRecord = rskTypeDAO.getRskType(request.getRskType().getType(), businessUnitList);
        RskType rskType = new RskType();
        if (request.isIsNew()) {
            if (!isNull(existingRecord)) {
                response.setMessage("DUPLICATE_RSK_TYPE");
                return response;
            } else {
                List<String> justThisBU = new ArrayList<>();
                justThisBU.add(request.getRskType().getBusinessUnit());
                List<RskTypeHist> oldRecords = rskTypeDAO.getRskTypeHistList(request.getRskType().getType(), justThisBU);
                if (!oldRecords.isEmpty()) {
                    RskTypeHist rskTypeHist = oldRecords.get(0);
                    if (!rskTypeHist.getBusinessUnit().equals(userInfo.getBusinessUnit())) {
                        response.setMessage("RSK_TYPE_ALREADY_EXISTS_IN_ANOTHER_BU");
                        return response;
                    } else if(isNull(request.getUseHistory())){
                        response.setMessage("RSK_TYPE_ALREADY_EXISTS_IN_HISTORY");
                        return response;
                    } else {
                        if(!isNull(rskTypeHist) && isNull(existingRecord)){
                            String[] excluded = {"rskTypePk"};
                            existingRecord = new RskType();
                            BeanUtils.copyProperties(rskTypeHist, existingRecord, excluded);
                        }
                        if (!request.getUseHistory()) {
                            BeanUtils.copyProperties(request.getRskType(), rskType);
                            rskType.setTypeRev(existingRecord.getTypeRev());
                        } else {
                            BeanUtils.copyProperties(existingRecord, rskType);
                        }
                    }

                } else {
                    BeanUtils.copyProperties(request.getRskType(), rskType);
                }
            }
        } else if (!isNull(existingRecord)) {
            BeanUtils.copyProperties(request.getRskType(), rskType);
        } else {
            request.setIsNew(true);
            BeanUtils.copyProperties(request.getRskType(), rskType);
        }
        Date now = dateUtils.getCurrentUTCDate();
        rskType.setDateModified(now);
        rskType.setWhoModified(userInfo.getLoginId());
        rskType.setTypeRev(rskType.getTypeRev() + 1);

        if (!isNull(rskType.getNextRunDate())
                && (isNull(existingRecord) || isNull(existingRecord.getNextRunDate()) ||
                (!existingRecord.getNextRunDate().equals(rskType.getNextRunDate()) &&
                        DateUtils.addDay(existingRecord.getNextRunDate(), -1).equals(rskType.getNextRunDate())))) {
            Calendar calNextRunDate = Calendar.getInstance();
            calNextRunDate.setTime(now);
            Calendar calTime = Calendar.getInstance();
            calTime.setTime(rskType.getNextRunDate());

            calNextRunDate.set(Calendar.HOUR, calTime.get(Calendar.HOUR));
            calNextRunDate.set(Calendar.MINUTE, calTime.get(Calendar.MINUTE));
            calNextRunDate.set(Calendar.SECOND, 0);
            calNextRunDate.set(Calendar.MILLISECOND,0);
            rskType.setNextRunDate(calNextRunDate.getTime());
        }

        if (request.isIsCommentsUpdated()) {
            rskType.setCommentsMtsn(memoService.saveMemo("RSK", rskType.getBusinessUnit(), request.getComments(), rskType.getCommentsMtsn()));
            // TODO: Update memo hist ?
        }
        rskTypeDAO.saveOrUpdateRskType(rskType, request.isIsNew());
        if (request.getUseHistory()) {
            DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(rskType.getAttachmentGrp(), "RSK",
                    rskType.getBusinessUnit(), "A", false);
            dmDocumentService.deleteOrReactivateDmWhereUsedList(List.of(dmWhereUsedDTO));
        }
        response.setRskType(rskType);
        return response;
    }

    public BaseDTO deleteRskType(RskTypeDeleteRequestDTO request) {
        BaseDTO response = new BaseDTO();
        if (!request.isOverride()) {
            List<String> businessUnits = businessUnitService.getAllChildrenOrParentBusinessUnits(request.getBusinessUnit());
            List<RskRecord> rskRecords = rskTypeDAO.getNonVdNonClsRskRecordsForRskType(request.getType(), businessUnits);
            if (rskRecords.size() > 0) {
                response.setMessage("NON_CLS_NON_VD_RSK_RECORDS_BELONG_TO_RSK_TYPE");
                return response;
            }
        }
        RskType rskType = rskTypeDAO.getRskType(request.getType(), request.getBusinessUnit());
        if (isNull(rskType)) {
            response.setMessage("RSK_TYPE_NOT_FOUND");
        } else {
            rskTypeDAO.deleteObject(rskType);
            DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(rskType.getAttachmentGrp(), "RSK",
                    rskType.getBusinessUnit(), "I", false);
            dmDocumentService.deleteOrReactivateDmWhereUsedList(List.of(dmWhereUsedDTO));
            deleteRskTypeRelations(rskType.getType(), rskType.getBusinessUnit());
        }
        return response;
    }

    public RskTypeApprGroupRelUpdateSaveResponseDTO updateSaveRskApprGroupRelRecord(RskTypeApprGroupRelUpdateSaveRequestDTO request) {
        RskTypeApprGroupRelUpdateSaveResponseDTO response = new RskTypeApprGroupRelUpdateSaveResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getRskTypeApprGroupRelRecord().getBusinessUnit());
        RskApprovals approvalRecord = new RskApprovals();
        BeanUtils.copyProperties(request.getRskTypeApprGroupRelRecord(), approvalRecord);
        if (approvalRecord.getRskApprovalsPk() == 0) {
            RskApprovals existingRecord = rskTypeDAO.getRskTypeApprGroupRel(request.getRskTypeApprGroupRelRecord().getRskType(), request.getRskTypeApprGroupRelRecord().getGroupId(), businessUnitList);
            if (!isNull(existingRecord)) {
                response.setMessage("DUPLICATE_RSK_TYPE_TO_APPR_GROUP_REL");
                return response;
            }
        } else if (isNull(rskTypeDAO.getRskApprovalsByPk(approvalRecord.getRskApprovalsPk()))) {
            response.setMessage("RSK_TYPE_APPR_GROUP_REL_NOT_FOUND");
            return response;
        }
        GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(businessUnitList, approvalRecord.getGroupId());
        if (isNull(gApprGroups)) {
            response.setMessage("PLEASE_ENTER_VALID_APPROVAL_GROUP");
            return response;
        }
        approvalRecord.setOrigBusinessUnit(gApprGroups.getBusinessUnit());
        Date now = dateUtils.getCurrentUTCDate();
        approvalRecord.setDateModified(now);
        approvalRecord.setWhoModified(userInfo.getLoginId());
        rskTypeDAO.saveOrUpdate(approvalRecord);
        RskTypeApprGroupRelDTO dto = rskTypeDAO.getRskTypeApprGroupRelWithDetail(request.getRskTypeApprGroupRelRecord().getRskType(), request.getRskTypeApprGroupRelRecord().getGroupId(), businessUnitList);
        response.setRskTypeApprGroupRelRecord(dto);
        return response;
    }

    public RskTypeApprGroupRelListResponseDTO getRskTypeApprGroupRelList(RskTypeRequestDTO request) {
        RskTypeApprGroupRelListResponseDTO response = new RskTypeApprGroupRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<RskTypeApprGroupRelDTO> rskTypeApprGroupRelList = rskTypeDAO.getRskTypeApprGroupRelList(request.getType(), businessUnitList);
        response.setRskTypeApprGroupRelList(rskTypeApprGroupRelList);
        return response;
    }

    public RskCaTypeRelListResponseDTO getRskTypeCaTypeRelList(RskCaTypeRelListRequestDTO request) {
        RskCaTypeRelListResponseDTO response = new RskCaTypeRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setRskTypeCaTypeRelList(rskTypeDAO.getRskTypeCaTypeRelList(request.getRskType(), businessUnitList));
        return response;
    }


    public RskCaTypeRelSaveUpdateResponseDTO updateSaveRskTypeRelCaTypeRecord(RskCaTypeRelSaveUpdateRequestDTO request) {
        RskCaTypeRelSaveUpdateResponseDTO response = new RskCaTypeRelSaveUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        RskTypeCaTypeRel updateRecord = request.getRskTypeCaTypeRelRecord();
        RskTypeCaTypeRel existingRecord = rskTypeDAO.getRskCaType(
                request.getRskTypeCaTypeRelRecord().getRskType(),
                request.getRskTypeCaTypeRelRecord().getCaType(),
                request.getRskTypeCaTypeRelRecord().getRiskImpact(),
                businessUnitList);
        if (request.getRskTypeCaTypeRelRecord().getRskTypeCaTypeRelPk() == 0) {
            if (!isNull(existingRecord)) {
                response.setMessage("DUPLICATE");
                return response;
            }
        } else {
            RskTypeCaTypeRel fetchedRecord = rskTypeDAO.getRskCaTypeByPk(request.getRskTypeCaTypeRelRecord().getRskTypeCaTypeRelPk());
            if (isNull(fetchedRecord)) {
                response.setMessage("RSK_TYPE_CA_TYPE_RELATION_NOT_FOUND");
                return response;
            } else if (!isNull(existingRecord) && (fetchedRecord.getRskTypeCaTypeRelPk() != existingRecord.getRskTypeCaTypeRelPk())) {
                response.setMessage("DUPLICATE");
                return response;
            } else {
                updateRecord = fetchedRecord;
                copyProperties(request.getRskTypeCaTypeRelRecord(), updateRecord);
            }
        }
        Date now = dateUtils.getCurrentUTCDate();
        updateRecord.setDateRevised(now);
        updateRecord.setRevisedBy(userInfo.getLoginId());
        CaType caType = caTypeDAO.getCaType(businessUnitList, updateRecord.getCaType());
        updateRecord.setOrigBusinessUnit(caType.getBusinessUnit());
        rskTypeDAO.saveOrUpdate(updateRecord);
        response.setRskTypeCaTypeRelRecord(rskTypeDAO.getRskCaType(
                request.getRskTypeCaTypeRelRecord().getRskType(),
                request.getRskTypeCaTypeRelRecord().getCaType(),
                request.getRskTypeCaTypeRelRecord().getRiskImpact(),
                businessUnitList));
        return response;
    }

//    public RskProcessReportTypeRelListResponseDTO getRskTypeRelProcessReportList(RskProcessReportTypeRelListRequestDTO request) {
//        RskProcessReportTypeRelListResponseDTO response = new RskProcessReportTypeRelListResponseDTO();
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        response.setRskTypeReportTypeRelList(rskTypeDAO.getRskTypeProcessReportRelList(request.getRskType(),request.rptSetupType(), businessUnitList));
//        return response;
//    }

    public RskTypeToCaTypeRelListResponseDTO getRskTypeRelCaTypeList(
            RskProcessReportTypeRelListRequestDTO request) {
        RskTypeToCaTypeRelListResponseDTO response = new RskTypeToCaTypeRelListResponseDTO();
        String rskType = request.getRskType();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);

        List<RskTypeCaTypeRel> rskTypeCaTypeRelList = rskTypeDAO
                .getRskTypeRelCaTypeList(rskType, businessUnitList);

        response.setRskTypeToRskCaTypeList(rskTypeCaTypeRelList);
        return response;
    }


    public RskProcessReportTypeRelListResponseDTO getRskTypeRelProcessReportList(
            RskProcessReportTypeRelListRequestDTO request) {
        RskProcessReportTypeRelListResponseDTO response = new RskProcessReportTypeRelListResponseDTO();
        String rskType = request.getRskType();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);

        List<RskTypeRptTypeRel> rskTypeRptTypeRelList = rskTypeDAO
                .getRskTypeRelProcessReportList(rskType, businessUnitList);

        response.setRskTypeReportTypeRelList(rskTypeRptTypeRelList);
        return response;
    }


    public RskTypeRelProcessReportTypeSaveUpdateResponseDTO updateSaveRskTypeRelProcessReportRecord(RskTypeRelProcessReportTypeSaveUpdateRequestDTO request) {
        RskTypeRelProcessReportTypeSaveUpdateResponseDTO response = new RskTypeRelProcessReportTypeSaveUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        RskTypeRptTypeRel record = request.getRskTypeRptTypeRel();
        RskTypeRptTypeRel existingRecord = rskTypeDAO.getRskReportType(record.getRskType(), record.getReportSetupType(), businessUnitList);
        if (existingRecord != null){
            response.setMessage("DUPLICATE");
            return response;
        }
        Date now = dateUtils.getCurrentUTCDate();
        record.setDateRevised(now);
        record.setRevisedBy(userInfo.getLoginId());
        RskProcessReport rskProcessReport = rskTypeDAO.getRskProcessReport(record.getReportSetupType(), businessUnitList);
        record.setOrigBusinessUnit(rskProcessReport.getBusinessUnit());
        rskTypeDAO.saveOrUpdate(request.getRskTypeRptTypeRel());
        response.setRskTypeProcessReportRelRecord(rskTypeDAO.getRskReportType(record.getRskType(), record.getReportSetupType(), businessUnitList));
        return response;
    }

    public BaseDTO deleteRskTypeApprGroupRelRecord(RskTypeApprGroupRelUpdateSaveRequestDTO request) {
        BaseDTO response = new BaseDTO();
        RskApprovals rskApprovals = rskTypeDAO.getRskApprovalsByPk(request.getRskTypeApprGroupRelRecord().getRskApprovalsPk());
        if (isNull(rskApprovals)) {
            response.setMessage("RSK_TYPE_CA_TYPE_REL_NOT_FOUND");
        } else {
            rskTypeDAO.deleteObject(rskApprovals);
        }
        return response;
    }

    public BaseDTO deleteRskTypeCaTypeRelRecord(RskCaTypeRelSaveUpdateRequestDTO request) {
        BaseDTO response = new BaseDTO();
        RskTypeCaTypeRel rskTypeCa = rskTypeDAO.getRskCaTypeByPk(request.getRskTypeCaTypeRelRecord().getRskTypeCaTypeRelPk());
        if (isNull(rskTypeCa)) {
            response.setMessage("RSK_TYPE_APPR_GROUP_REL_NOT_FOUND");
        } else {
            rskTypeDAO.deleteObject(rskTypeCa);
        }
        return response;
    }

    public BaseDTO deleteRskTypeRelProcessReportType(RskTypeRelProcessReportTypeDeleteRequestDTO request) {
        rskTypeDAO.deleteRskTypeRelProcessReportType(request.getRskTypeRptTypeRel());
        return new BaseDTO();
    }

//    public BaseDTO deleteRskTypeRelProcessReportRecord(RskTypeRelProcessRequestDTO request) throws Exception {
//        BaseDTO response = new BaseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        RskTypeProcessCdRelDTO dto = rskTypeDAO.getRskTypeProcessReportRelList(request.getRskType(), request.getReportSetupType(), businessUnits);
//        if (!isNull(dto)) {
//            rskTypeDAO.deleteRskTypeProcessCdRelRecord(dto.getRskType(), dto.getProcessCode(), dto.getBusinessUnit());
//        } else {
//            response.setMessage("RSK_TYPE_PROCESS_CD_REL_NOT_FOUND");
//        }
//        return response;
//    }


//    public RskTypeProcessCdRelListResponseDTO getRskTypeProcessCdRelList(RskTypeRequestDTO request) {
//        RskTypeProcessCdRelListResponseDTO response = new RskTypeProcessCdRelListResponseDTO();
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        List<RskTypeProcessCdRelDTO> rskTypeProcessCdRelList = rskTypeDAO.getRskTypeProcessCdRelList(request.getType(), businessUnitList);
//        response.setRskTypeProcessCdRelList(rskTypeProcessCdRelList);
//        return response;
//    }

    public RskTypesForReportResponseDTO getRskTypesForReport(BaseRequestDTO request) {
        RskTypesForReportResponseDTO response = new RskTypesForReportResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<String> viewAllowedTypeList = null;
        if (utilService.isSupplierRestricted()){
            viewAllowedTypeList = utilService.getViewAllowedTypeList("RSKTypesView");
        }
        List<RskType> activeRskTypeRecords = new ArrayList<>();
        if (isNull(viewAllowedTypeList)){
            activeRskTypeRecords = rskTypeDAO.getRskTypeList(businessUnitList);
        }
        else {
            activeRskTypeRecords = rskTypeDAO.getRskTypeList(viewAllowedTypeList, businessUnitList);
        }
        List<String> activeRskTypes = activeRskTypeRecords.stream().map(RskType::getType).distinct().sorted().collect(Collectors.toList());
        response.setActiveRskTypes(activeRskTypes);

        List<String> allRskTypes = rskTypeDAO.getAllRskTypeHist(businessUnitList, viewAllowedTypeList);
        response.setAllRskTypes(allRskTypes);
        return response;
    }


//    public BaseDTO deleteRskTypeProcessCdRelRecord(RskTypeProcessCdRelRequestDTO request) throws Exception {
//        BaseDTO response = new BaseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        RskTypeProcessCdRelDTO dto = rskTypeDAO.getRskTypeProcessCdRel(request.getRskType(), request.getProcessCode(), businessUnits);
//        if (!isNull(dto)) {
//            rskTypeDAO.deleteRskTypeProcessCdRelRecord(dto.getRskType(), dto.getProcessCode(), dto.getBusinessUnit());
//        } else {
//            response.setMessage("RSK_TYPE_PROCESS_CD_REL_NOT_FOUND");
//        }
//
//        return response;
//    }

    public RskTypePotAreaOfImpactResponseDTO getRskTypePotAreaOfImpactList(RskTypeRequestDTO request) {
        RskTypePotAreaOfImpactResponseDTO response = new RskTypePotAreaOfImpactResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<RskTypePotAreaOfImpactRelDTO> rskTypePotAreaOfImpactRelList = rskTypeDAO.getRskTypePotAreaOfImpactRelList(request.getType(), businessUnitList);
        response.setRskTypePotAreaOfImpactRelList(rskTypePotAreaOfImpactRelList);
        return response;
    }

    public RskTypePotAreaOfImpactUpdateSaveResponseDTO updateSaveRskTypePotAreaOfImpactRecord(RskTypePotAreaOfImpactUpdateSaveRequestDTO request) {
        RskTypePotAreaOfImpactUpdateSaveResponseDTO response = new RskTypePotAreaOfImpactUpdateSaveResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getRskTypePotAreaOfImpactRelRecord().getBusinessUnit());
        RskTypePotAreaOfImpact newRecord = new RskTypePotAreaOfImpact();
        BeanUtils.copyProperties(request.getRskTypePotAreaOfImpactRelRecord(), newRecord);
        if (request.getRskTypePotAreaOfImpactRelRecord().getRskTypePotAreaOfImpactPk() == 0) {
            RskTypePotAreaOfImpact existingRecord = rskTypeDAO.getRskTypePotAreaOfImpactRel(request.getRskTypePotAreaOfImpactRelRecord().getRskType(), request.getRskTypePotAreaOfImpactRelRecord().getPotentialAreasOfImpactName(), businessUnitList);
            if (existingRecord != null) {
                response.setMessage("DUPLICATE_RSK_POTENTIAL_AREAS_OF_IMPACT_NAME");
                return response;
            }
        } else if (isNull(rskTypeDAO.rskTypePotAreaOfImpactByPk(newRecord.getRskTypePotAreaOfImpactPk()))) {
            response.setMessage("RSK_TYPE_POTENTIAL_AREAS_OF_IMPACT_NAME_NOT_FOUND");
            return response;
        }
        RskPotAreaOfImpact rskPotAreaOfImpact = rskTypeDAO.getPotentialAreasOfImpact(newRecord.getPotentialAreasOfImpactName(), businessUnitList);
        newRecord.setOrigBusinessUnit(rskPotAreaOfImpact.getBusinessUnit());
        rskTypeDAO.saveOrUpdate(newRecord);
        response.setRskTypePotAreaOfImpactRelRecord(newRecord);
        return response;
    }

    public BaseDTO deleteRskTypePotAreaOfImpactRecord(RskTypePotAreaOfImpactUpdateSaveRequestDTO request) {
        BaseDTO response = new BaseDTO();
        RskTypePotAreaOfImpact rskTypePotAreaOfImpact = rskTypeDAO.rskTypePotAreaOfImpactByPk(request.getRskTypePotAreaOfImpactRelRecord().getRskTypePotAreaOfImpactPk());
        if (isNull(rskTypePotAreaOfImpact)) {
            response.setMessage("INVALID_POTENTIAL_AREAS_OF_IMPACT_NAME");
        } else {
            rskTypeDAO.deleteObject(rskTypePotAreaOfImpact);
        }
        return response;
    }

    public RskTypeCaRelationResponseDTO getRskTypeCaRelation(RskTypeCaRelationRequestDTO request) throws Exception{
        RskTypeCaRelationResponseDTO response = new RskTypeCaRelationResponseDTO();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        RskTypeHist rskType = rskTypeDAO.getRskTypeHist(request.getRskType(), request.getRskTypeRev(), businessUnitList);
        if("T".equals(rskType.getUseRskTypeToCaTypeRel())) {
            response.setCaRelation(rskTypeDAO.getRskTypeCaRelation(businessUnitList, request.getRskType()));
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

    public void deleteRskTypeRelations(String rskType, String businessUnit) {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(businessUnit);
        rskTypeDAO.deleteRskTypeRelations(businessUnitList, rskType, "rskType", RskApprovals.class);
        rskTypeDAO.deleteRskTypeRelations(businessUnitList, rskType, "rskType", RskTypePotAreaOfImpact.class);
        rskTypeDAO.deleteRskTypeRelations(businessUnitList, rskType, "rskType", RskTypeCaTypeRel.class);
        rskTypeDAO.deleteRskTypeRelations(businessUnitList, rskType, "rskType", RskTypeProcessReportRel.class);
        rskTypeDAO.deleteRskTypeRelations(businessUnitList, rskType, "rskType", GSecToRskType.class);
    }
}
