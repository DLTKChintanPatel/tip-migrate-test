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
import com.tiptech.tipqadatamodel.domain.ApqTaskPlanTmplt;
import com.tiptech.tipqadatamodel.domain.CaTypeProcessCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.RskApprovals;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.domain.RskTypePotentialAreasOfImpact;
import com.tiptech.tipqadatamodel.domain.RskTypeProcessCdRel;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.ApqTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.dto.ApqTypeTaskPlanTempRelUpdateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskReportTypeRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskReportTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotentialAreasOfImpactRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotentialAreasOfImpactUpdateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeProcessCdRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypePotentialAreasOfImpactResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypePotentialAreasOfImpactUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelUpdateSaveResponseDTO;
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
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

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
    public RskTypeProcessCdRelUpdateSaveResponseDTO updateSaveRskTypeProcessCdRelRecord(RskTypeProcessCdRelUpdateSaveRequestDTO request) {
        RskTypeProcessCdRelUpdateSaveResponseDTO response = new RskTypeProcessCdRelUpdateSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getRskTypeProcessCdRelRecord().getBusinessUnit());
        RskTypeProcessCdRel newRskTypeProcessCdRelRecord = new RskTypeProcessCdRel();
        String[] excluded = {"processDesc"};
        BeanUtils.copyProperties(request.getRskTypeProcessCdRelRecord(), newRskTypeProcessCdRelRecord, excluded);
        if(request.isIsNew()) {
            newRskTypeProcessCdRelRecord.setRskTypeProcessCdRelPk(0);
            newRskTypeProcessCdRelRecord.setBusinessUnit(request.getRskTypeProcessCdRelRecord().getBusinessUnit());
            if(rskTypeDAO.getRskTypeProcessCdRel(request.getRskTypeProcessCdRelRecord().getRskType(), request.getRskTypeProcessCdRelRecord().getProcessCode(), businessUnits) != null) {
                response.setMessage("DUPLICATE_RSK_TYPE_TO_PROCESS_CD_REL");
                return response;
            }
        } else {
            if(!rskTypeDAO.verifyRskTypeProcessCdRelRecord(newRskTypeProcessCdRelRecord)) {
                response.setMessage("RSK_TYPE_PROCESS_CD_REL_NOT_FOUND");
                return response;
            }
        }
        rskTypeDAO.updateSaveRskTypeProcessCdRelRecord(newRskTypeProcessCdRelRecord, request.isIsNew());
        RskTypeProcessCdRelDTO dto = rskTypeDAO.getRskTypeProcessCdRel(request.getRskTypeProcessCdRelRecord().getRskType(), request.getRskTypeProcessCdRelRecord().getProcessCode(), businessUnits);
        response.setRskTypeProcessCdRelRecord(dto);
        return response;
    }

    public BaseDTO deleteRskTypeProcessCdRelRecord(RskTypeProcessCdRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        RskTypeProcessCdRelDTO dto = rskTypeDAO.getRskTypeProcessCdRel(request.getRskType(), request.getProcessCode(), businessUnits);
        if (!isNull(dto)) {
            rskTypeDAO.deleteRskTypeProcessCdRelRecord(dto.getRskType(), dto.getProcessCode(), dto.getBusinessUnit());
        } else {
            response.setMessage("RSK_TYPE_PROCESS_CD_REL_NOT_FOUND");
        }

        return response;
    }

    public RskTypePotentialAreasOfImpactResponseDTO getRskTypePotentialAreasOfImpactList(RskTypeRequestDTO request) {
        RskTypePotentialAreasOfImpactResponseDTO response = new RskTypePotentialAreasOfImpactResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<RskTypePotentialAreasOfImpactRelDTO> rskTypePotentialAreasOfImpactRelList = rskTypeDAO.getRskTypePotentialAreasOfImpactRelList(request.getType(), businessUnitList);
        response.setRskTypePotentialAreasOfImpactRelList(rskTypePotentialAreasOfImpactRelList);
        return response;
    }

    public RskTypePotentialAreasOfImpactUpdateSaveResponseDTO updateSaveRskTypePotentialAreasOfImpactRecord(RskTypePotentialAreasOfImpactUpdateSaveRequestDTO request) {
        RskTypePotentialAreasOfImpactUpdateSaveResponseDTO response = new RskTypePotentialAreasOfImpactUpdateSaveResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getRskTypePotentialAreasOfImpactRelRecord().getBusinessUnit());
        RskTypePotentialAreasOfImpact newRecord = new RskTypePotentialAreasOfImpact();
        BeanUtils.copyProperties(request.getRskTypePotentialAreasOfImpactRelRecord(), newRecord);
        if (request.getRskTypePotentialAreasOfImpactRelRecord().getRskTypePotentialAreasOfImpactPk() == 0) {
            RskTypePotentialAreasOfImpact existingRecord = rskTypeDAO.getRskTypePotentialAreasOfImpactRel(request.getRskTypePotentialAreasOfImpactRelRecord().getRskType(), request.getRskTypePotentialAreasOfImpactRelRecord().getPotentialAreasOfImpactName(), businessUnitList);
            if (existingRecord != null) {
                response.setMessage("DUPLICATE_RSK_POTENTIAL_AREAS_OF_IMPACT_NAME");
                return response;
            }
        } else if (isNull(rskTypeDAO.rskTypePotentialAreasOfImpactByPk(newRecord.getRskTypePotentialAreasOfImpactPk()))) {
            response.setMessage("RSK_TYPE_POTENTIAL_AREAS_OF_IMPACT_NAME_NOT_FOUND");
            return response;
        }
        rskTypeDAO.saveOrUpdate(newRecord);
        //RskTypePotentialAreasOfImpactResponseDTO dto = rskTypeDAO.getRskTypePotentialAreasOfImpactRelList(request.getRskTypePotentialAreasOfImpactRelRecord().getRskType(),businessUnitList);
        //response.setRskTypePotentialAreasOfImpactRelRecord(dto);
        return response;
    }

    public BaseDTO deleteRskTypePotentialAreasOfImpactRecord(RskTypePotentialAreasOfImpactUpdateSaveRequestDTO request) {
        BaseDTO response = new BaseDTO();
        RskTypePotentialAreasOfImpact rskTypePotentialAreasOfImpact = rskTypeDAO.rskTypePotentialAreasOfImpactByPk(request.getRskTypePotentialAreasOfImpactRelRecord().getRskTypePotentialAreasOfImpactPk());
        if (isNull(rskTypePotentialAreasOfImpact)) {
            response.setMessage("INVALID_POTENTIAL_AREAS_OF_IMPACT_NAME");
        } else {
            rskTypeDAO.deleteObject(rskTypePotentialAreasOfImpact);
        }
        return response;
    }
}
