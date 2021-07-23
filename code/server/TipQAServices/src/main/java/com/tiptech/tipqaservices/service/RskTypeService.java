// LINT_TAG A41EA1C0C7D8D9FD1E0F48A486527E29187C553F2E3589B90554DCC0490D1D1D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;
import com.tiptech.tipqadatamodel.dao.RskTypeDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.ApqApprovals;
import com.tiptech.tipqadatamodel.domain.ChTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.RskApprovals;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypePotAreaOfImpact;
import com.tiptech.tipqadatamodel.domain.RskTypeProcessCdRel;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskProcessReportTypeRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskProcessReportTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotAreaOfImpactRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotAreaOfImpactUpdateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeProcessCdRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeRelCaTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeRelCaTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeRelProcessReportListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeRelProcessReportListResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.ChTypeToProcessReportTypeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProcessReportTypeSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProcessReportTypeSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypePotAreaOfImpactResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypePotAreaOfImpactUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeRelProcessReportTypeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeRelProcessReportTypeSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeRelProcessReportTypeSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeRelProcessRequestDTO;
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

import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

//import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelListResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelUpdateSaveRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelUpdateSaveResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeStdLnRelListResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeStdLnRelRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeStdLnRelUpdateSaveRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeStdLnRelUpdateSaveResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeTaskPlanTempRelListResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeTaskPlanTempRelRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeTaskPlanTempRelUpdateSaveRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeTaskPlanTempRelUpdateSaveResponseDTO;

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

        List<RskType> rskTypes = rskTypeDAO.getRskTypeList(rskTypesCreate, request.getBusinessUnit());
        response.setRskTypeList(rskTypes);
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
            }
        } else if (!isNull(existingRecord)) {
            BeanUtils.copyProperties(existingRecord, rskType);
        } else {
            response.setMessage("RSK_TYPE_NOT_FOUND");
            return response;
        }
        BeanUtils.copyProperties(request.getRskType(), rskType);
        Date now = dateUtils.getCurrentDBDate();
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
        response.setRskType(rskType);
        return response;
    }

    public BaseDTO deleteRskTypeApprGroupRelRecord(RskTypeApprGroupRelUpdateSaveRequestDTO request) {
        BaseDTO response = new BaseDTO();
        RskApprovals rskApprovals = rskTypeDAO.getRskApprovalsByPk(request.getRskTypeApprGroupRelRecord().getRskApprovalsPk());
        if (isNull(rskApprovals)) {
            response.setMessage("RSK_TYPE_APPR_GROUP_REL_NOT_FOUND");
        } else {
            rskTypeDAO.deleteObject(rskApprovals);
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
        Date now = dateUtils.getCurrentDBDate();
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

    public RskTypeRelCaTypeResponseDTO updateSaveRskTypeRelCaTypeRecord(RskTypeRelCaTypeRequestDTO request) {
        RskTypeRelCaTypeResponseDTO response = new RskTypeRelCaTypeResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<RskTypeCaTypeRel> rptList = rskTypeDAO.getRskTypeCaTypeRelList(businessUnitList,request.getRskTypeCaTypeRelRecord().getRskType(), request.getRskTypeCaTypeRelRecord().getCaType());
        if(rptList.size() == 0){
            if(request.isIsNew()){
                rskTypeDAO.saveObject(request.getRskTypeCaTypeRelRecord());
            } else {
                rskTypeDAO.saveOrUpdate(request.getRskTypeCaTypeRelRecord());
            }
           // response.setRskTypeCaTypeRelList(businessUnitList, request.getRskTypeCaTypeRelRecord().getCaType(), request.getRskTypeCaTypeRelRecord().getRskType()));
        } else {
            response.setMessage("DUPLICATE_CA_TYPE_RELATION");
        }
        return response;
    }

//    public ChTypeToProcessReportTypeSaveUpdateResponseDTO saveUpdateChTypeToProcessReportType(ChTypeToProcessReportTypeSaveUpdateRequestDTO request) {
//        ChTypeToProcessReportTypeSaveUpdateResponseDTO response = new ChTypeToProcessReportTypeSaveUpdateResponseDTO();
//        String businessUnit = request.getBusinessUnit();
//        ChTypeRptTypeRel chTypeRptTypeRel = request.getChTypeRptTypeRel();
//        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);
//
//        if(complaintHandlingDAO.getChProcessReport(chTypeRptTypeRel.getChRptType(), businessUnitList) != null) {
//            chTypeRptTypeRel.setBusinessUnit(businessUnit);
//            complaintHandlingDAO.saveUpdateChTypeToProcessReportType(chTypeRptTypeRel);
//            ChTypeRptTypeRel updatedChTypeRptTypeRel = complaintHandlingDAO.getChTypeRptTypeRel(chTypeRptTypeRel.getChType(), chTypeRptTypeRel.getChRptType(), businessUnit);
//            response.setChTypeRptTypeRel(updatedChTypeRptTypeRel);
//        } else {
//            response.setMessage("PLEASE_ENTER_A_VALID_PROCESS_REPORT_TYPE_BEFORE_CONTINUING");
//        }
//
//        return response;
//    }

    public RskProcessReportTypeRelListResponseDTO getRskTypeRelProcessReportList(RskProcessReportTypeRelListRequestDTO request) {
        RskProcessReportTypeRelListResponseDTO response = new RskProcessReportTypeRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setRskTypeReportTypeRelList(rskTypeDAO.getRskTypeProcessReportRelList(request.getRskType(), businessUnitList));
        return response;
    }


    public RskTypeRelProcessReportTypeSaveUpdateResponseDTO updateSaveRskTypeRelProcessReportRecord(RskTypeRelProcessReportTypeSaveUpdateRequestDTO request) {
        RskTypeRelProcessReportTypeSaveUpdateResponseDTO response = new RskTypeRelProcessReportTypeSaveUpdateResponseDTO();
        String businessUnit = request.getBusinessUnit();
        RskTypeRptTypeRel rskTypeProcessReportRelRecord = new RskTypeRptTypeRel();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);
        if(rskTypeDAO.getRskTypeProcessReportRelList(rskTypeProcessReportRelRecord.getRskType(), businessUnitList) != null) {
            rskTypeProcessReportRelRecord.setBusinessUnit(businessUnit);
            rskTypeDAO.saveUpdateRskTypeRelProcessReportType(rskTypeProcessReportRelRecord);
            RskTypeRptTypeRel updatedRskTypeRptTypeRel = rskTypeDAO.getRskTypeRptTypeRel(rskTypeProcessReportRelRecord.getRskType(),rskTypeProcessReportRelRecord.getReportSetupType(), businessUnit);
            response.setRskTypeProcessReportRelRecord(updatedRskTypeRptTypeRel);
        } else {
            response.setMessage("PLEASE_ENTER_A_VALID_PROCESS_REPORT_TYPE_BEFORE_CONTINUING");
        }
        return response;

    }

    public BaseDTO deleteRskTypeRelProcessReportType(RskTypeRelProcessReportTypeDeleteRequestDTO request) {
        rskTypeDAO.deleteRskTypeRelProcessReportType(request.getRskTypeProcessReportRelRecord());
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


    public RskTypeProcessCdRelListResponseDTO getRskTypeProcessCdRelList(RskTypeRequestDTO request) {
        RskTypeProcessCdRelListResponseDTO response = new RskTypeProcessCdRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<RskTypeProcessCdRelDTO> rskTypeProcessCdRelList = rskTypeDAO.getRskTypeProcessCdRelList(request.getType(), businessUnitList);
        response.setRskTypeProcessCdRelList(rskTypeProcessCdRelList);
        return response;
    }

    public RskTypesForReportResponseDTO getRskTypesForReport(BaseRequestDTO request) {
        RskTypesForReportResponseDTO response = new RskTypesForReportResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());

        List<RskType> activeRskTypeRecords = rskTypeDAO.getRskTypeList(businessUnitList);
        List<String> activeRskTypes = activeRskTypeRecords.stream().map(RskType::getType).distinct().sorted().collect(Collectors.toList());
        response.setActiveRskTypes(activeRskTypes);

        List<String> allRskTypes = rskTypeDAO.getAllRskTypeHist(businessUnitList);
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
        rskTypeDAO.saveOrUpdate(newRecord);
        //RskTypePotAreaOfImpactResponseDTO dto = rskTypeDAO.getRskTypePotAreaOfImpactRelList(request.getRskTypePotAreaOfImpactRelRecord().getRskType(),businessUnitList);
        //response.setRskTypePotAreaOfImpactRelRecord(dto);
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
}
