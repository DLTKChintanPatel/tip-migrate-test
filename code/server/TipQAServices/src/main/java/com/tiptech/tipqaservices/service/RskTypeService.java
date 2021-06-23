// LINT_TAG 11AC97B3E293598C160FA70ABE14CA0E5A17C6C91F30E7325B35EF91D1DB32B0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.RskTypeDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.RskType;
//import com.tiptech.tipqadatamodel.domain.RskTypeCaCdRel;
//import com.tiptech.tipqadatamodel.domain.RskTypeCategoryCdRel;
//import com.tiptech.tipqadatamodel.domain.RskTypeCcCdRel;
//import com.tiptech.tipqadatamodel.domain.RskTypeDefectLocationRel;
//import com.tiptech.tipqadatamodel.domain.RskTypeFactoryCodeRel;
//import com.tiptech.tipqadatamodel.domain.RskTypeProcessCdRel;
//import com.tiptech.tipqadatamodel.domain.RskTypeStdLnRel;
//import com.tiptech.tipqadatamodel.domain.RskTypeTaskPlanTemplate;
//import com.tiptech.tipqadatamodel.dto.RskTypeCategoryCdRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaReportTypeRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaReportTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeApprGroupRelDTO;
//import com.tiptech.tipqadatamodel.dto.RskTypeCauseCdRelDTO;
//import com.tiptech.tipqadatamodel.dto.RskTypeCorrectCdRelDTO;
//import com.tiptech.tipqadatamodel.dto.RskTypeDefectLocRelDTO;
//import com.tiptech.tipqadatamodel.dto.RskTypeProcessCdRelDTO;
//import com.tiptech.tipqadatamodel.dto.RskTypeStdLnRelDTO;
//import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelListResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelUpdateSaveRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelUpdateSaveResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeCategoryCdRelListResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeCategoryCdRelRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeCategoryCdRelUpdateSaveRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeCategoryCdRelUpdateSaveResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeCauseCdRelListResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeCauseCdRelRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeCauseCdRelUpdateSaveRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeCauseCdRelUpdateSaveResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeCorrectCdRelListResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeCorrectCdRelRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeCorrectCdRelUpdateSaveRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeCorrectCdRelUpdateSaveResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeDefectLocRelListResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeDefectLocRelRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeDefectLocRelUpdateSaveRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeDefectLocRelUpdateSaveResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeFactoryCdRelListResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeFactoryCdRelRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeFactoryCdRelUpdateSaveRequestDTO;
//import com.tiptech.tipqaservices.dto.RskTypeFactoryCdRelUpdateSaveResponseDTO;
//import com.tiptech.tipqaservices.dto.RskTypeHistListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeProcessCdRelDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.ApqTypeResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypesForReportResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeListResponseDTO;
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
import com.tiptech.tipqaservices.dto.RskTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypesForReportResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.context.annotation.Scope;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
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
    private BusinessUnitDAO businessUnitDAO;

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
    
//    public RskTypeHistListResponseDTO getRskTypeHistList(RskTypeRequestDTO request) {
//        RskTypeHistListResponseDTO response = new RskTypeHistListResponseDTO();
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
//        List<RskTypeHist> rskTypeHistList = rskTypeDAO.getRskTypeHistList(request.getType(), businessUnitList);
//        if(rskTypeHistList != null) {
//            for (RskTypeHist rskTypeHist : rskTypeHistList) {
//                if (rskTypeHist.getRskTypeExt() == null) {
//                    RskTypeExtHist rskTypeExt = new RskTypeExtHist();
//                    rskTypeExt.setUseEmailForCa(gBusinessUnit.getUseEmailForCa());
//                    rskTypeExt.setNotiTempltEscalation("Default CA Escalation Template");
//                    rskTypeExt.setNotiTempltReassigned("Default CA Notification Template");
//                    rskTypeExt.setNotiTempltWarnUser("Default CA Escalation Template");
//                    rskTypeHist.setRskTypeExt(rskTypeExt);
//                } else {
//                    rskTypeHist.getRskTypeExt().setRskTypeHist(null);
//                    if (rskTypeHist.getRskTypeExt().getUseEmailForCa() == null) {
//                        rskTypeHist.getRskTypeExt().setUseEmailForCa(gBusinessUnit.getUseEmailForCa());
//                    }
//                }
//            }
//        }
//        response.setRskTypeHistList(rskTypeHistList);
//        return response;
//    }
//
//     public RskTypeUpdateSaveResponseDTO updateSaveRskTypeRecord(RskTypeUpdateSaveRequestDTO request) {
//        RskTypeUpdateSaveResponseDTO response = new RskTypeUpdateSaveResponseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getRskTypeRecord().getBusinessUnit());
//        RskType rskTypeRecord = rskTypeDAO.getRskType(businessUnits, request.getRskTypeRecord().getType());
//        if(!isNull(rskTypeRecord) && request.isIsNew()) {
//            response.setMessage("DUPLICATE_RSK_TYPE");
//            return response;
//        }
//        RskType newRskTypeRecord = new RskType();
//        if(request.isIsNew()) {
//            RskTypeHist rskTypeHist = rskTypeDAO.getRskTypeHist(request.getRskTypeRecord().getType(), null, businessUnits);
//            if (request.getUseHistory() == null) {
//                if (!isNull(rskTypeHist) && isNull(rskTypeRecord)) {
//                    response.setMessage("DUPLICATE_RSK_TYPE_USE_HISTORY");
//                    return response;
//                }
//                BeanUtils.copyProperties(request.getRskTypeRecord(), newRskTypeRecord);
//            } else {
//                if(!isNull(rskTypeHist) && isNull(rskTypeRecord)){
//                    String[] excluded = {"rskTypePk"};
//                    rskTypeRecord = new RskType();
//                    rskTypeRecord.setRskTypeExt(new RskTypeExt());
//                    BeanUtils.copyProperties(rskTypeHist, rskTypeRecord, excluded);
//                    BeanUtils.copyProperties(rskTypeHist.getRskTypeExt(), rskTypeRecord.getRskTypeExt(), excluded);
//                }
//                if (!request.getUseHistory()) {
//                    BeanUtils.copyProperties(request.getRskTypeRecord(), newRskTypeRecord);
//                    newRskTypeRecord.setTypeRev(rskTypeRecord.getTypeRev());
//                } else {
//                    BeanUtils.copyProperties(rskTypeRecord, newRskTypeRecord);
//                }
//            }
//        } else if (!isNull(rskTypeRecord)) {
//            BeanUtils.copyProperties(request.getRskTypeRecord(), newRskTypeRecord);
//        } else {
//            response.setMessage("RSK_TYPE_NOT_FOUND");
//            return response;
//        }
//        newRskTypeRecord.setTypeRev(newRskTypeRecord.getTypeRev() + 1);
//        newRskTypeRecord.setRevDate(utilDAO.getDBCurrentDate());
//        newRskTypeRecord.setWhoModified(userInfo.getLoginId());
//        if(request.getRskTypeRecord().isRskTypeCommentsUpdated() && (request.getUseHistory() == null || !request.getUseHistory())) {
//            newRskTypeRecord.setCommentsMtsn(memoService.saveMemo("CA", newRskTypeRecord.getBusinessUnit(), request.getRskTypeRecord().getRskTypeCommentsText(), 0L));
//        }
//        newRskTypeRecord.getRskTypeExt().setRskType(newRskTypeRecord);
//        newRskTypeRecord.getRskTypeExt().setBusinessUnit(newRskTypeRecord.getBusinessUnit());
//        newRskTypeRecord.getRskTypeExt().setTypeCode(newRskTypeRecord.getType());
//        newRskTypeRecord.getRskTypeExt().setTypeRev(newRskTypeRecord.getTypeRev());
//        rskTypeDAO.updateSaveRskTypeRecord(newRskTypeRecord, request.isIsNew());
//        rskTypeRecord = rskTypeDAO.getRskType(businessUnits, request.getRskTypeRecord().getType());
//        response.setRskTypeRecord(rskTypeRecord);
//        return response;
//    }
//
//    public BaseDTO deleteRskTypeRecord(RskTypeRequestDTO request) throws Exception {
//        BaseDTO response = new BaseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        RskType rskTypeRecord = rskTypeDAO.getRskType(businessUnits, request.getType());
//        if (!isNull(rskTypeRecord)) {
//            rskTypeDAO.deleteRskType(rskTypeRecord.getType(), rskTypeRecord.getBusinessUnit());
//        } else {
//            response.setMessage("CA_TYPE_NOT_FOUND");
//        }
//
//        return response;
//    }
//
    public RskTypeApprGroupRelListResponseDTO getRskTypeApprGroupRelList(RskTypeRequestDTO request) {
        RskTypeApprGroupRelListResponseDTO response = new RskTypeApprGroupRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<RskTypeApprGroupRelDTO> rskTypeApprGroupRelList = rskTypeDAO.getRskTypeApprGroupRelList(request.getType(), businessUnitList);
        response.setRskTypeApprGroupRelList(rskTypeApprGroupRelList);
        return response;
    }
//
//    public RskTypeApprGroupRelUpdateSaveResponseDTO updateSaveCaApprGroupRelRecord(RskTypeApprGroupRelUpdateSaveRequestDTO request) {
//        RskTypeApprGroupRelUpdateSaveResponseDTO response = new RskTypeApprGroupRelUpdateSaveResponseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getRskTypeApprGroupRelRecord().getBusinessUnit());
//        CaApprovals newCaApprovalsRecord = new CaApprovals();
//        String[] excluded = {"dateModified", "whoModified", "groupDesc"};
//        BeanUtils.copyProperties(request.getRskTypeApprGroupRelRecord(), newCaApprovalsRecord, excluded);
//        if(request.isIsNew()) {
//            newCaApprovalsRecord.setCaApprovalsPk(0);
//            newCaApprovalsRecord.setBusinessUnit(request.getRskTypeApprGroupRelRecord().getBusinessUnit());
//            if(rskTypeDAO.getRskTypeApprGroupRel(request.getRskTypeApprGroupRelRecord().getRskType(), request.getRskTypeApprGroupRelRecord().getGroupId(), businessUnits) != null) {
//                response.setMessage("DUPLICATE_CA_TYPE_TO_APPR_GROUP_REL");
//                return response;
//            }
//        } else {
//            if(!rskTypeDAO.verifyRskTypeApprGroupRelRecord(newCaApprovalsRecord)) {
//                response.setMessage("CA_TYPE_APPR_GROUP_REL_NOT_FOUND");
//                return response;
//            }
//        }
//        newCaApprovalsRecord.setDateModified(utilDAO.getDBCurrentDate());
//        newCaApprovalsRecord.setWhoModified(userInfo.getLoginId());
//        rskTypeDAO.updateSaveRskTypeApprGroupRelRecord(newCaApprovalsRecord, request.isIsNew());
//        RskTypeApprGroupRelDTO dto = rskTypeDAO.getRskTypeApprGroupRel(request.getRskTypeApprGroupRelRecord().getRskType(), request.getRskTypeApprGroupRelRecord().getGroupId(), businessUnits);
//        response.setRskTypeApprGroupRelRecord(dto);
//        return response;
//    }
//
//    public BaseDTO deleteRskTypeApprGroupRelRecord(RskTypeApprGroupRelRequestDTO request) throws Exception {
//        BaseDTO response = new BaseDTO();
//       List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        RskTypeApprGroupRelDTO dto = rskTypeDAO.getRskTypeApprGroupRel(request.getRskType(), request.getGroupId(), businessUnits);
//        if (!isNull(dto)) {
//            rskTypeDAO.deleteRskTypeApprGroupRelRecord(dto.getRskType(), dto.getGroupId(), dto.getBusinessUnit());
//        } else {
//            response.setMessage("CA_TYPE_APPR_GROUP_REL_NOT_FOUND");
//        }
//
//        return response;
//    }
//
//    public RskTypeCategoryCdRelListResponseDTO getRskTypeCategoryCdRelList(RskTypeRequestDTO request) {
//        RskTypeCategoryCdRelListResponseDTO response = new RskTypeCategoryCdRelListResponseDTO();
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        List<RskTypeCategoryCdRelDTO> rskTypeCategoryCdRelList = rskTypeDAO.getRskTypeCategoryCdRelList(request.getType(), businessUnitList);
//        response.setRskTypeCategoryCdRelList(rskTypeCategoryCdRelList);
//        return response;
//    }
//
//    public RskTypeCategoryCdRelUpdateSaveResponseDTO updateSaveRskTypeCategoryCdRelRecord(RskTypeCategoryCdRelUpdateSaveRequestDTO request) {
//        RskTypeCategoryCdRelUpdateSaveResponseDTO response = new RskTypeCategoryCdRelUpdateSaveResponseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getRskTypeCategoryCdRelRecord().getBusinessUnit());
//
//        RskTypeCategoryCdRel newRskTypeCategoryCdRelRecord = new RskTypeCategoryCdRel();
//        String[] excluded = {"categoryDesc"};
//        BeanUtils.copyProperties(request.getRskTypeCategoryCdRelRecord(), newRskTypeCategoryCdRelRecord, excluded);
//        if(request.isIsNew()) {
//            newRskTypeCategoryCdRelRecord.setRskTypeCategoryCdRelPk(0);
//            newRskTypeCategoryCdRelRecord.setBusinessUnit(request.getRskTypeCategoryCdRelRecord().getBusinessUnit());
//            if(rskTypeDAO.getRskTypeCategoryCdRel(request.getRskTypeCategoryCdRelRecord().getRskType(), request.getRskTypeCategoryCdRelRecord().getCaCategory(), businessUnits) != null) {
//                response.setMessage("DUPLICATE_CA_TYPE_TO_CATEGORY_CD_REL");
//                return response;
//            }
//        } else {
//            if(!rskTypeDAO.verifyRskTypeCategoryCdRelRecord(newRskTypeCategoryCdRelRecord)) {
//                response.setMessage("CA_TYPE_CATEGORY_CD_REL_NOT_FOUND");
//                return response;
//            }
//        }
//        rskTypeDAO.updateSaveRskTypeCategoryCdRelRecord(newRskTypeCategoryCdRelRecord, request.isIsNew());
//        RskTypeCategoryCdRelDTO dto = rskTypeDAO.getRskTypeCategoryCdRel(request.getRskTypeCategoryCdRelRecord().getRskType(), request.getRskTypeCategoryCdRelRecord().getCaCategory(), businessUnits);
//        response.setRskTypeCategoryCdRelRecord(dto);
//        return response;
//    }
//
//    public BaseDTO deleteRskTypeCategoryCdRelRecord(RskTypeCategoryCdRelRequestDTO request) throws Exception {
//        BaseDTO response = new BaseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        RskTypeCategoryCdRelDTO dto = rskTypeDAO.getRskTypeCategoryCdRel(request.getRskType(), request.getCaCategory(), businessUnits);
//        if (!isNull(dto)) {
//            rskTypeDAO.deleteRskTypeCategoryCdRelRecord(dto.getRskType(), dto.getCaCategory(), dto.getBusinessUnit());
//        } else {
//            response.setMessage("CA_TYPE_CATEGORY_CD_REL_NOT_FOUND");
//        }
//
//        return response;
//    }
//
//    public RskTypeCauseCdRelListResponseDTO getRskTypeCauseCdRelList(RskTypeRequestDTO request) {
//        RskTypeCauseCdRelListResponseDTO response = new RskTypeCauseCdRelListResponseDTO();
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        List<RskTypeCauseCdRelDTO> rskTypeCauseCdRelList = rskTypeDAO.getRskTypeCauseCdRelList(request.getType(), businessUnitList);
//        response.setRskTypeCauseCdRelList(rskTypeCauseCdRelList);
//        return response;
//    }
//
//    public RskTypeCauseCdRelUpdateSaveResponseDTO updateSaveRskTypeCauseCdRelRecord(RskTypeCauseCdRelUpdateSaveRequestDTO request) {
//        RskTypeCauseCdRelUpdateSaveResponseDTO response = new RskTypeCauseCdRelUpdateSaveResponseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getRskTypeCauseCdRelRecord().getBusinessUnit());
//        RskTypeCcCdRel newRskTypeCauseCdRelRecord = new RskTypeCcCdRel();
//        String[] excluded = {"causeLongDesc"};
//        BeanUtils.copyProperties(request.getRskTypeCauseCdRelRecord(), newRskTypeCauseCdRelRecord, excluded);
//        if(request.isIsNew()) {
//            newRskTypeCauseCdRelRecord.setRskTypeCcCdRelPk(0);
//            newRskTypeCauseCdRelRecord.setBusinessUnit(request.getRskTypeCauseCdRelRecord().getBusinessUnit());
//            if(rskTypeDAO.getRskTypeCauseCdRel(request.getRskTypeCauseCdRelRecord().getRskType(), request.getRskTypeCauseCdRelRecord().getCauseCode(), businessUnits) != null) {
//                response.setMessage("DUPLICATE_CA_TYPE_TO_CAUSE_CD_REL");
//                return response;
//            }
//        } else {
//            if(!rskTypeDAO.verifyRskTypeCauseCdRelRecord(newRskTypeCauseCdRelRecord)) {
//                response.setMessage("CA_TYPE_CAUSE_CD_REL_NOT_FOUND");
//                return response;
//            }
//        }
//        rskTypeDAO.updateSaveRskTypeCauseCdRelRecord(newRskTypeCauseCdRelRecord, request.isIsNew());
//        RskTypeCauseCdRelDTO dto = rskTypeDAO.getRskTypeCauseCdRel(request.getRskTypeCauseCdRelRecord().getRskType(), request.getRskTypeCauseCdRelRecord().getCauseCode(), businessUnits);
//        response.setRskTypeCauseCdRelRecord(dto);
//        return response;
//    }
//
//    public BaseDTO deleteRskTypeCauseCdRelRecord(RskTypeCauseCdRelRequestDTO request) throws Exception {
//        BaseDTO response = new BaseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        RskTypeCauseCdRelDTO dto = rskTypeDAO.getRskTypeCauseCdRel(request.getRskType(), request.getCauseCode(), businessUnits);
//        if (!isNull(dto)) {
//            rskTypeDAO.deleteRskTypeCauseCdRelRecord(dto.getRskType(), dto.getCauseCode(), dto.getBusinessUnit());
//        } else {
//            response.setMessage("CA_TYPE_CAUSE_CD_REL_NOT_FOUND");
//        }
//
//        return response;
//    }
//
//    public RskTypeCorrectCdRelListResponseDTO getRskTypeCorrectCdRelList(RskTypeRequestDTO request) {
//        RskTypeCorrectCdRelListResponseDTO response = new RskTypeCorrectCdRelListResponseDTO();
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        List<RskTypeCorrectCdRelDTO> rskTypeCorrectCdRelList = rskTypeDAO.getRskTypeCorrectCdRelList(request.getType(), businessUnitList);
//        response.setRskTypeCorrectCdRelList(rskTypeCorrectCdRelList);
//        return response;
//    }
//
//    public RskTypeCorrectCdRelUpdateSaveResponseDTO updateSaveRskTypeCorrectCdRelRecord(RskTypeCorrectCdRelUpdateSaveRequestDTO request) {
//        RskTypeCorrectCdRelUpdateSaveResponseDTO response = new RskTypeCorrectCdRelUpdateSaveResponseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getRskTypeCorrectCdRelRecord().getBusinessUnit());
//        RskTypeCaCdRel newRskTypeCorrectCdRelRecord = new RskTypeCaCdRel();
//        String[] excluded = {"correctLongDesc"};
//        BeanUtils.copyProperties(request.getRskTypeCorrectCdRelRecord(), newRskTypeCorrectCdRelRecord, excluded);
//        if(request.isIsNew()) {
//            newRskTypeCorrectCdRelRecord.setRskTypeCaCdRelPk(0);
//            newRskTypeCorrectCdRelRecord.setBusinessUnit(request.getRskTypeCorrectCdRelRecord().getBusinessUnit());
//            if(rskTypeDAO.getRskTypeCorrectCdRel(request.getRskTypeCorrectCdRelRecord().getRskType(), request.getRskTypeCorrectCdRelRecord().getCorrectCode(), businessUnits) != null) {
//                response.setMessage("DUPLICATE_CA_TYPE_TO_CORRECT_CD_REL");
//                return response;
//            }
//        } else {
//            if(!rskTypeDAO.verifyRskTypeCorrectCdRelRecord(newRskTypeCorrectCdRelRecord)) {
//                response.setMessage("CA_TYPE_CORRECT_CD_REL_NOT_FOUND");
//                return response;
//            }
//        }
//        rskTypeDAO.updateSaveRskTypeCorrectCdRelRecord(newRskTypeCorrectCdRelRecord, request.isIsNew());
//        RskTypeCorrectCdRelDTO dto = rskTypeDAO.getRskTypeCorrectCdRel(request.getRskTypeCorrectCdRelRecord().getRskType(), request.getRskTypeCorrectCdRelRecord().getCorrectCode(), businessUnits);
//        response.setRskTypeCorrectCdRelRecord(dto);
//        return response;
//    }
//
//    public BaseDTO deleteRskTypeCorrectCdRelRecord(RskTypeCorrectCdRelRequestDTO request) throws Exception {
//        BaseDTO response = new BaseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        RskTypeCorrectCdRelDTO dto = rskTypeDAO.getRskTypeCorrectCdRel(request.getRskType(), request.getCorrectCode(), businessUnits);
//        if (!isNull(dto)) {
//            rskTypeDAO.deleteRskTypeCorrectCdRelRecord(dto.getRskType(), dto.getCorrectCode(), dto.getBusinessUnit());
//        } else {
//            response.setMessage("CA_TYPE_CORRECT_CD_REL_NOT_FOUND");
//        }
//
//        return response;
//    }
//
//    public RskTypeDefectLocRelListResponseDTO getRskTypeDefectLocRelList(RskTypeRequestDTO request) {
//        RskTypeDefectLocRelListResponseDTO response = new RskTypeDefectLocRelListResponseDTO();
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        List<RskTypeDefectLocRelDTO> rskTypeDefectLocRelList = rskTypeDAO.getRskTypeDefectLocRelList(request.getType(), businessUnitList);
//        response.setRskTypeDefectLocRelList(rskTypeDefectLocRelList);
//        return response;
//    }
//
//    public RskTypeDefectLocRelUpdateSaveResponseDTO updateSaveRskTypeDefectLocRelRecord(RskTypeDefectLocRelUpdateSaveRequestDTO request) {
//        RskTypeDefectLocRelUpdateSaveResponseDTO response = new RskTypeDefectLocRelUpdateSaveResponseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getRskTypeDefectLocRelRecord().getBusinessUnit());
//        RskTypeDefectLocationRel newRskTypeDefectLocRelRecord = new RskTypeDefectLocationRel();
//        String[] excluded = {"defectLocDesc"};
//        BeanUtils.copyProperties(request.getRskTypeDefectLocRelRecord(), newRskTypeDefectLocRelRecord, excluded);
//        if(request.isIsNew()) {
//            newRskTypeDefectLocRelRecord.setRskTypeDefectLocRelPk(0);
//            newRskTypeDefectLocRelRecord.setBusinessUnit(request.getRskTypeDefectLocRelRecord().getBusinessUnit());
//            if(rskTypeDAO.getRskTypeDefectLocRel(request.getRskTypeDefectLocRelRecord().getRskType(), request.getRskTypeDefectLocRelRecord().getDefectLocation(), businessUnits) != null) {
//                response.setMessage("DUPLICATE_CA_TYPE_TO_DEFECT_LOC_REL");
//                return response;
//            }
//        } else {
//            if(!rskTypeDAO.verifyRskTypeDefectLocRelRecord(newRskTypeDefectLocRelRecord)) {
//                response.setMessage("CA_TYPE_DEFECT_LOC_REL_NOT_FOUND");
//                return response;
//            }
//        }
//        rskTypeDAO.updateSaveRskTypeDefectLocRelRecord(newRskTypeDefectLocRelRecord, request.isIsNew());
//        RskTypeDefectLocRelDTO dto = rskTypeDAO.getRskTypeDefectLocRel(request.getRskTypeDefectLocRelRecord().getRskType(), request.getRskTypeDefectLocRelRecord().getDefectLocation(), businessUnits);
//        response.setRskTypeDefectLocRelRecord(dto);
//        return response;
//    }
//
//    public BaseDTO deleteRskTypeDefectLocRelRecord(RskTypeDefectLocRelRequestDTO request) throws Exception {
//        BaseDTO response = new BaseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        RskTypeDefectLocRelDTO dto = rskTypeDAO.getRskTypeDefectLocRel(request.getRskType(), request.getDefectLocation(), businessUnits);
//        if (!isNull(dto)) {
//            rskTypeDAO.deleteRskTypeDefectLocRelRecord(dto.getRskType(), dto.getDefectLocation(), dto.getBusinessUnit());
//        } else {
//            response.setMessage("CA_TYPE_DEFECT_LOC_REL_NOT_FOUND");
//        }
//
//        return response;
//    }
//
//    public RskTypeFactoryCdRelListResponseDTO getRskTypeFactoryCdRelList(RskTypeRequestDTO request) {
//        RskTypeFactoryCdRelListResponseDTO response = new RskTypeFactoryCdRelListResponseDTO();
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        List<RskTypeFactoryCdRelDTO> rskTypeFactoryCdRelList = rskTypeDAO.getRskTypeFactoryCdRelList(request.getType(), businessUnitList);
//        response.setRskTypeFactoryCdRelList(rskTypeFactoryCdRelList);
//        return response;
//    }
//
//    public RskTypeFactoryCdRelUpdateSaveResponseDTO updateSaveRskTypeFactoryCdRelRecord(RskTypeFactoryCdRelUpdateSaveRequestDTO request) {
//        RskTypeFactoryCdRelUpdateSaveResponseDTO response = new RskTypeFactoryCdRelUpdateSaveResponseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getRskTypeFactoryCdRelRecord().getBusinessUnit());
//        RskTypeFactoryCodeRel newRskTypeFactoryCdRelRecord = new RskTypeFactoryCodeRel();
//        String[] excluded = {"factoryDesc"};
//        BeanUtils.copyProperties(request.getRskTypeFactoryCdRelRecord(), newRskTypeFactoryCdRelRecord, excluded);
//        if(request.isIsNew()) {
//            newRskTypeFactoryCdRelRecord.setRskTypeFactoryCodeRelPk(0);
//            newRskTypeFactoryCdRelRecord.setBusinessUnit(request.getRskTypeFactoryCdRelRecord().getBusinessUnit());
//            if(rskTypeDAO.getRskTypeFactoryCdRel(request.getRskTypeFactoryCdRelRecord().getRskType(), request.getRskTypeFactoryCdRelRecord().getFactoryCode(), businessUnits) != null) {
//                response.setMessage("DUPLICATE_CA_TYPE_TO_FACTORY_CD_REL");
//                return response;
//            }
//        } else {
//            if(!rskTypeDAO.verifyRskTypeFactoryCdRelRecord(newRskTypeFactoryCdRelRecord)) {
//                response.setMessage("CA_TYPE_FACTORY_CD_REL_NOT_FOUND");
//                return response;
//            }
//        }
//        rskTypeDAO.updateSaveRskTypeFactoryCdRelRecord(newRskTypeFactoryCdRelRecord, request.isIsNew());
//        RskTypeFactoryCdRelDTO dto = rskTypeDAO.getRskTypeFactoryCdRel(request.getRskTypeFactoryCdRelRecord().getRskType(), request.getRskTypeFactoryCdRelRecord().getFactoryCode(), businessUnits);
//        response.setRskTypeFactoryCdRelRecord(dto);
//        return response;
//    }
//
//    public BaseDTO deleteRskTypeFactoryCdRelRecord(RskTypeFactoryCdRelRequestDTO request) throws Exception {
//        BaseDTO response = new BaseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        RskTypeFactoryCdRelDTO dto = rskTypeDAO.getRskTypeFactoryCdRel(request.getRskType(), request.getFactoryCode(), businessUnits);
//        if (!isNull(dto)) {
//            rskTypeDAO.deleteRskTypeFactoryCdRelRecord(dto.getRskType(), dto.getFactoryCode(), dto.getBusinessUnit());
//        } else {
//            response.setMessage("RSK_TYPE_FACTORY_CD_REL_NOT_FOUND");
//        }
//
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
//
//    public RskTypeProcessCdRelUpdateSaveResponseDTO updateSaveRskTypeProcessCdRelRecord(RskTypeProcessCdRelUpdateSaveRequestDTO request) {
//        RskTypeProcessCdRelUpdateSaveResponseDTO response = new RskTypeProcessCdRelUpdateSaveResponseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getRskTypeProcessCdRelRecord().getBusinessUnit());
//        RskTypeProcessCdRel newRskTypeProcessCdRelRecord = new RskTypeProcessCdRel();
//        String[] excluded = {"processDesc"};
//        BeanUtils.copyProperties(request.getRskTypeProcessCdRelRecord(), newRskTypeProcessCdRelRecord, excluded);
//        if(request.isIsNew()) {
//            newRskTypeProcessCdRelRecord.setRskTypeProcessCdRelPk(0);
//            newRskTypeProcessCdRelRecord.setBusinessUnit(request.getRskTypeProcessCdRelRecord().getBusinessUnit());
//            if(rskTypeDAO.getRskTypeProcessCdRel(request.getRskTypeProcessCdRelRecord().getRskType(), request.getRskTypeProcessCdRelRecord().getProcessCode(), businessUnits) != null) {
//                response.setMessage("DUPLICATE_CA_TYPE_TO_PROCESS_CD_REL");
//                return response;
//            }
//        } else {
//            if(!rskTypeDAO.verifyRskTypeProcessCdRelRecord(newRskTypeProcessCdRelRecord)) {
//                response.setMessage("CA_TYPE_PROCESS_CD_REL_NOT_FOUND");
//                return response;
//            }
//        }
//        rskTypeDAO.updateSaveRskTypeProcessCdRelRecord(newRskTypeProcessCdRelRecord, request.isIsNew());
//        RskTypeProcessCdRelDTO dto = rskTypeDAO.getRskTypeProcessCdRel(request.getRskTypeProcessCdRelRecord().getRskType(), request.getRskTypeProcessCdRelRecord().getProcessCode(), businessUnits);
//        response.setRskTypeProcessCdRelRecord(dto);
//        return response;
//    }
//
//    public BaseDTO deleteRskTypeProcessCdRelRecord(RskTypeProcessCdRelRequestDTO request) throws Exception {
//        BaseDTO response = new BaseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        RskTypeProcessCdRelDTO dto = rskTypeDAO.getRskTypeProcessCdRel(request.getRskType(), request.getProcessCode(), businessUnits);
//        if (!isNull(dto)) {
//            rskTypeDAO.deleteRskTypeProcessCdRelRecord(dto.getRskType(), dto.getProcessCode(), dto.getBusinessUnit());
//        } else {
//            response.setMessage("CA_TYPE_PROCESS_CD_REL_NOT_FOUND");
//        }
//
//        return response;
//    }
//
//    public RskTypeStdLnRelListResponseDTO getRskTypeStdLnRelList(RskTypeRequestDTO request) {
//        RskTypeStdLnRelListResponseDTO response = new RskTypeStdLnRelListResponseDTO();
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        List<RskTypeStdLnRelDTO> rskTypeStdLnRelList = rskTypeDAO.getRskTypeStdLnRelList(request.getType(), businessUnitList);
//        response.setRskTypeStdLnRelList(rskTypeStdLnRelList);
//        return response;
//    }
//
//    public RskTypeStdLnRelUpdateSaveResponseDTO updateSaveRskTypeStdLnRelRecord(RskTypeStdLnRelUpdateSaveRequestDTO request) {
//        RskTypeStdLnRelUpdateSaveResponseDTO response = new RskTypeStdLnRelUpdateSaveResponseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getRskTypeStdLnRelRecord().getBusinessUnit());
//        RskTypeStdLnRel newRskTypeStdLnRelRecord = new RskTypeStdLnRel();
//        String[] excluded = {"standMessMtsn", "attachmentGrp", "attachmentGrpTemplate"};
//        BeanUtils.copyProperties(request.getRskTypeStdLnRelRecord(), newRskTypeStdLnRelRecord, excluded);
//        if(request.isIsNew()) {
//            newRskTypeStdLnRelRecord.setRskTypeStdLnRelPk(0);
//            newRskTypeStdLnRelRecord.setBusinessUnit(request.getRskTypeStdLnRelRecord().getBusinessUnit());
//            if(rskTypeDAO.getRskTypeStdLnRel(request.getRskTypeStdLnRelRecord().getRskType(), request.getRskTypeStdLnRelRecord().getMessagenum(), businessUnits) != null) {
//                response.setMessage("DUPLICATE_CA_TYPE_TO_STD_LN_REL");
//                return response;
//            }
//        } else {
//            RskTypeStdLnRelDTO existingRecord = rskTypeDAO.getRskTypeStdLnRel(request.getRskTypeStdLnRelRecord().getRskType(), request.getRskTypeStdLnRelRecord().getMessagenum(), businessUnits);
//            if( existingRecord != null && existingRecord.getRskTypeStdLnRelPk() != request.getRskTypeStdLnRelRecord().getRskTypeStdLnRelPk()) {
//                response.setMessage("DUPLICATE_CA_TYPE_TO_STD_LN_REL");
//                return response;
//            }
//            if(!rskTypeDAO.verifyRskTypeStdLnRelRecord(newRskTypeStdLnRelRecord)) {
//                response.setMessage("CA_TYPE_STD_LN_REL_NOT_FOUND");
//                return response;
//            }
//        }
//        rskTypeDAO.updateSaveRskTypeStdLnRelRecord(newRskTypeStdLnRelRecord, request.isIsNew());
//        RskTypeStdLnRelDTO dto = rskTypeDAO.getRskTypeStdLnRel(request.getRskTypeStdLnRelRecord().getRskType(), request.getRskTypeStdLnRelRecord().getMessagenum(), businessUnits);
//        response.setRskTypeStdLnRelRecord(dto);
//        return response;
//    }
//
//    public BaseDTO deleteRskTypeStdLnRelRecord(RskTypeStdLnRelRequestDTO request) throws Exception {
//        BaseDTO response = new BaseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        RskTypeStdLnRelDTO dto = rskTypeDAO.getRskTypeStdLnRel(request.getRskType(), request.getMessagenum(), businessUnits);
//        if (!isNull(dto)) {
//            rskTypeDAO.deleteRskTypeStdLnRelRecord(dto.getRskType(), dto.getMessagenum(), dto.getBusinessUnit());
//        } else {
//            response.setMessage("CA_TYPE_STD_LN_REL_NOT_FOUND");
//        }
//
//        return response;
//    }
//
//    public RskTypeTaskPlanTempRelListResponseDTO getRskTypeTaskPlanTempRelList(RskTypeRequestDTO request) {
//        RskTypeTaskPlanTempRelListResponseDTO response = new RskTypeTaskPlanTempRelListResponseDTO();
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        List<RskTypeTaskPlanTempRelDTO> rskTypeTaskPlanTempRelList = rskTypeDAO.getRskTypeTaskPlanTempRelList(request.getType(), businessUnitList);
//        response.setRskTypeTaskPlanTempRelList(rskTypeTaskPlanTempRelList);
//        return response;
//    }
//
//    public RskTypeTaskPlanTempRelUpdateSaveResponseDTO updateSaveRskTypeTaskPlanTempRelRecord(RskTypeTaskPlanTempRelUpdateSaveRequestDTO request) {
//        RskTypeTaskPlanTempRelUpdateSaveResponseDTO response = new RskTypeTaskPlanTempRelUpdateSaveResponseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getRskTypeTaskPlanTempRelRecord().getBusinessUnit());
//        RskTypeTaskPlanTemplate newRskTypeTaskPlanTempRelRecord = new RskTypeTaskPlanTemplate();
//        String[] excluded = {"templateDesc"};
//        BeanUtils.copyProperties(request.getRskTypeTaskPlanTempRelRecord(), newRskTypeTaskPlanTempRelRecord, excluded);
//        if(request.isIsNew()) {
//            newRskTypeTaskPlanTempRelRecord.setRskTypeTaskPlanTemplatePk(0);
//            newRskTypeTaskPlanTempRelRecord.setBusinessUnit(request.getRskTypeTaskPlanTempRelRecord().getBusinessUnit());
//            if(rskTypeDAO.getRskTypeTaskPlanTempRel(request.getRskTypeTaskPlanTempRelRecord().getRskType(), request.getRskTypeTaskPlanTempRelRecord().getTemplateName(), businessUnits) != null) {
//                response.setMessage("DUPLICATE_CA_TYPE_TO_TASK_PLAN_TEMP_REL");
//                return response;
//            }
//        } else {
//            if(!rskTypeDAO.verifyRskTypeTaskPlanTempRelRecord(newRskTypeTaskPlanTempRelRecord)) {
//                response.setMessage("CA_TYPE_TASK_PLAN_TEMP_REL_NOT_FOUND");
//                return response;
//            }
//        }
//        rskTypeDAO.updateSaveRskTypeTaskPlanTempRelRecord(newRskTypeTaskPlanTempRelRecord, request.isIsNew());
//        RskTypeTaskPlanTempRelDTO dto = rskTypeDAO.getRskTypeTaskPlanTempRel(request.getRskTypeTaskPlanTempRelRecord().getRskType(), request.getRskTypeTaskPlanTempRelRecord().getTemplateName(), businessUnits);
//        response.setRskTypeTaskPlanTempRelRecord(dto);
//        return response;
//    }
//
//    public BaseDTO deleteRskTypeTaskPlanTempRelRecord(RskTypeTaskPlanTempRelRequestDTO request) throws Exception {
//        BaseDTO response = new BaseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        RskTypeTaskPlanTempRelDTO dto = rskTypeDAO.getRskTypeTaskPlanTempRel(request.getRskType(), request.getTemplateName(), businessUnits);
//        if (!isNull(dto)) {
//            rskTypeDAO.deleteRskTypeTaskPlanTempRelRecord(dto.getRskType(), dto.getTemplateName(), dto.getBusinessUnit());
//        } else {
//            response.setMessage("CA_TYPE_TASK_PLAN_TEMP_REL_NOT_FOUND");
//        }
//
//        return response;
//    }
//
//    public CaReportTypeRelResponseDTO getRskTypeReportTypeRelList(CaReportTypeRelRequestDTO request) {
//        CaReportTypeRelResponseDTO response = new CaReportTypeRelResponseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        List<String> typeList = new ArrayList<>();
//        if(StringUtils.isNotBlank(request.getType())) {
//            typeList.add(request.getType());
//        }
//        response.setRskTypeReportTypeRelList(rskTypeDAO.getCaReportTypeList(businessUnits, typeList));
//        return response;
//    }
//
//    public CaReportTypeRelResponseDTO updateSaveCaReportTypeRelRecord(CaReportTypeRelRequestDTO request) {
//        CaReportTypeRelResponseDTO response = new CaReportTypeRelResponseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        List<RskTypeRptTypeRel> rptList = rskTypeDAO.getCaReportTypeList(businessUnits, request.getRskTypeReportTypeRelRecord().getRskType(), request.getRskTypeReportTypeRelRecord().getCaRptType());
//        if(rptList.size() == 0){
//            if(request.isIsNew()){
//                rskTypeDAO.saveObject(request.getRskTypeReportTypeRelRecord());
//            } else {
//                rskTypeDAO.saveOrUpdate(request.getRskTypeReportTypeRelRecord());
//            }
//            response.setRskTypeReportTypeRelRecord(rskTypeDAO.getCaReportType(businessUnits, request.getRskTypeReportTypeRelRecord().getRskType(), request.getRskTypeReportTypeRelRecord().getCaRptType()));
//        } else {
//            response.setMessage("DUPLICATE_REPORT_TYPE_RELATION");
//        }
//        return response;
//    }
//
//    public CaReportTypeRelResponseDTO deleteRskTypeReportTypeRelRecord(CaReportTypeRelRequestDTO request) {
//        CaReportTypeRelResponseDTO response = new CaReportTypeRelResponseDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        List<RskTypeRptTypeRel> rptList = rskTypeDAO.getCaReportTypeList(businessUnits, request.getType(), request.getCaRptType());
//        if(rptList.size() == 1){
//            rskTypeDAO.deleteObject(rptList.get(0));
//        } else {
//            response.setMessage("INVALID_PROCESS_REPORT_TYPE");
//        }
//        return response;
//    }
//
//    public CaReportTypeRelResponseDTO getCaReportTypeList(CaReportTypeRelRequestDTO request) {
//        CaReportTypeRelResponseDTO response = new CaReportTypeRelResponseDTO();
//        response.setCaReportTypeList(rskTypeDAO.getCaProcessReport(request.getBusinessUnit()));
//        return response;
//    }
}
