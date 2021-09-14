// LINT_TAG 18B7A13C6EE30080EA78E3757CCF35E894D3A96F126BCA4BD1771F960640BC2C
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.CmApprovals;
import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.domain.CmTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.CmTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeReportTypeRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeReportTypeRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeReportTypeRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeApprGroupRelUpdateSaveResponseDTO;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Map;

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
            cmTypeDAO.deleteObject(cmType);
        }
        return response;
    }

    public CmTypeListResponseDTO getCmTypesToCreate(BaseRequestDTO request) {
        CmTypeListResponseDTO response = new CmTypeListResponseDTO();

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        List<String> cmTypesToCreate = securityDAO.getUserCMypesCreate(request.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
        //Update the allow deny map in userInfo
        allowDenyMap.put("CMTypesCreate", cmTypesToCreate);
        if(cmTypesToCreate.size() > 0) {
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
        CmTypeRptTypeRel existingRecord = cmTypeDAO.getCmReportType(cmTypeRptTypeRel.getCmType(), cmTypeRptTypeRel.getCmRptType(), businessUnitList);
        if (cmTypeRptTypeRel.getCmTypeRptTypeRelPk() == 0) {
            if (!isNull(existingRecord)) {
                response.setMessage("DUPLICATE_CM_TYPE_TO_PROCESS_REPORT_REL");
                return response;
            }
        } else if (isNull(cmTypeDAO.getCmReportTypeByPk(cmTypeRptTypeRel.getCmTypeRptTypeRelPk()))) {
            response.setMessage("CM_TYPE_PROCESS_REPORT_REL_NOT_FOUND");
            return response;
        } else if (isNull(existingRecord)) {
            response.setMessage("PLEASE_ENTER_VALID_PROCESS_REPORT");
            return response;
        }
        CmTypeRptTypeRel existingRec = cmTypeDAO.getCmReportTypeWithoutCurrent(cmTypeRptTypeRel.getCmType(), cmTypeRptTypeRel.getCmRptType(), cmTypeRptTypeRel.getCmTypeRptTypeRelPk(), businessUnitList);
        if (!isNull(existingRec)) {
            response.setMessage("DUPLICATE_CM_TYPE_TO_PROCESS_REPORT_REL");
            return response;
        }
        Date now = dateUtils.getCurrentUTCDate();
        cmTypeRptTypeRel.setDateModified(now);
        cmTypeRptTypeRel.setWhoModified(utilService.getCurrentLoginId());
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
}
