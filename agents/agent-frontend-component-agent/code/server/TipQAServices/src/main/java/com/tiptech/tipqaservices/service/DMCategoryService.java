// LINT_TAG E8291FA5758A58AFB9DF679AE6266F22FE5D1C935EFBF07122A1C13A7D90F7A3
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.dao.DMTypeDAO;
import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.DmCategoryExt;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DMCatToApprovalsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMCatToApprovalsUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMCatToApprovalsUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMCategoryUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmCategoryDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmCategoryUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.validationAssignToDataResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.DMCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.DMCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.DmCatToApprovalsRequestDTO;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
/**
 *
 * @author Ryali
 */
@Service(value = "DMCategoryService")
@Scope("singleton")
public class DMCategoryService {

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DMCategoryDAO dmCategoryDAO;
    
    @Autowired
    private DMTypeDAO dmTypeDAO;
    
    @Autowired
    private DateUtils dateUtils;
    

    @Autowired
    private UserInfo userInfo;

    //@Autowired
    //private DmCatToApprovalDAO dmCatToApprovalDAO;
    @Autowired
    private GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Autowired
    private NonconformanceService nonconformanceService;

    //#DM CATEGORY CRUDE
    public DMCategoryListResponseDTO getDmCategory(DMCategoryRequestDTO req) {
        DMCategoryListResponseDTO response = new DMCategoryListResponseDTO();

        List<String> buList;
        if(req.getQueryLbu()) {
            buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        String rstat = req.getRstatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        String type = null;
        if (StringUtils.isNotEmpty(req.getDmType())) {
            DmType typeObj = dmTypeDAO.getDmType(buList, req.getDmType());
            if (typeObj != null && "T".equals(typeObj.getUseDmTypeToCatRel())) {
                type = req.getDmType();
            }
        }
        List<DmCategory> result = dmCategoryDAO.getDMCategoryList(buList,
                req.getDmCategory(),
                req.getDmCategoryDesc(),
                type,
                rstat);

        response.setDmCategoryList(result);

        return response;
    }

    public BaseDTO deleteOrReactivateDmCategory(DmCategoryDeleteOrReactivateRequestDTO request) throws Exception{
        BaseDTO response = new BaseDTO();
        if (request.isIsReactivating()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(DmCategory.class, "dmCategory",
                    request.getDmCategory().getDmCategory(), request.getBusinessUnit(), request.isIsNew(), request.isIsReactivating());
            if (!StringHelper.isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        return dmCategoryDAO.deleteOrReactivateDmCategory(request.getDmCategory().getDmCategoryPk(), dateUtils.getCurrentUTCDate(),
                userInfo.getLoginId());
    }

    public DmCategoryUpdateResponseDTO updateDMCategory(DMCategoryUpdateRequestDTO request) throws Throwable {

        DmCategoryUpdateResponseDTO response = new DmCategoryUpdateResponseDTO();
        DmCategory dmCategory = request.getDmCategory();
        List<String> businessUnits = new ArrayList<>();
        businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        String rstat = dmCategory.getRStatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }

        //Prevent Blank categoty
        if (StringHelper.isNullorEmpty(dmCategory.getDmCategory())
                || dmCategory.getDmCategory().trim().isEmpty()) {
            response.setMessage("PLEASE_ENTER_A_DM_CATEGORY_CODE_BEFORE_CONTINUING");
            return response;
        }

        //Prevent duplicate on new
        if (request.isIsNew()) {
                String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(DmCategory.class, "dmCategory",
                        request.getDmCategory().getDmCategory(), request.getBusinessUnit(), request.isIsNew(), request.isIsReactivating());
                if (!StringHelper.isNullorEmpty(duplicateCodeFoundMessage)) {
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setMessage(duplicateCodeFoundMessage);
                    return response;
                }
            dmCategory.setRStatus(rstat);
        }

        dmCategoryDAO.saveOrUpdate(dmCategory);

        //Get again
        List<DmCategory> dmCategoryList = dmCategoryDAO.getDMCategoryList(
                businessUnits,
                dmCategory.getDmCategory(),
                dmCategory.getDmCategoryDesc(),
                null,
                rstat);

        if (dmCategoryList.isEmpty()) {
            response.setMessage("ERROR");
            return response;
        }

        DmCategory updated = dmCategoryList.get(0);
        response.setDmCategory(updated);

        //Update Ext
        DmCategoryExt ext = new DmCategoryExt(
                updated.getDmCategoryPk(),
                userInfo.getLoginId(),
                dateUtils.getCurrentUTCDate(),
                updated.getBusinessUnit());
        
        dmCategoryDAO.saveOrUpdate(ext);
        
        updated.setRevisedBy(ext.getRevisedBy());
        updated.setDateRevised(ext.getDateRevised());

        return response;

    }
    //#END DM CATEGORY CRUDE

    public DMCatToApprovalsListResponseDTO getDMCatToApprovalList(DMCategoryRequestDTO req) {
        DMCatToApprovalsListResponseDTO response = new DMCatToApprovalsListResponseDTO();

        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<DmCatToAprovals> result = 
                dmCategoryDAO.getDMCatToApprovalList(buList,
                req.getDmCategory());

        response.setDmCatToAprovalsList(result);
        return response;
    }
    
    public DMCatToApprovalsUpdateResponseDTO updateDMCatToApprovals(
            DMCatToApprovalsUpdateRequestDTO request) throws Throwable {

        DMCatToApprovalsUpdateResponseDTO response = new DMCatToApprovalsUpdateResponseDTO();
        DmCatToAprovals dcta = request.getDmCatToAprovals();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(dcta.getBusinessUnit());

        DmCatToAprovals dmCatToAprovals = dmCategoryDAO.getDMCatToApprovalRecord(dcta.getDmCategory(), dcta.getApprovalGroup(), dcta.getBusinessUnit());
        if(dmCatToAprovals != null && (dmCatToAprovals.getDmCatToAprovalsPk() != dcta.getDmCatToAprovalsPk())) {
            response.setMessage("DUPLICATE_RECORD_EXIST");
            return response;
        }

        validationAssignToDataResponseDTO assigneeValidationResponse = nonconformanceService.validateAssignToData(dcta.getApprovalGroup(), "", "");
        if(!isNullorEmpty(assigneeValidationResponse.getMessage())) {
            response.setMessage("THE_PERSON_OR_APPROVAL_GROUP_ENTERED_IS_NOT_VALID");
            return response;
        }
        
        dmCategoryDAO.saveOrUpdate(dcta);

        //Get again
        DmCatToAprovals record = dmCategoryDAO.getDMCatToApprovalRecord(dcta.getDmCategory(), dcta.getApprovalGroup(), dcta.getBusinessUnit());

        if (record == null) {
            response.setMessage("ERROR");
            return response;
        }

        response.setDmCatToAprovals(record);
        return response;
    }
    
    public boolean deleteDmCatToApproval(DmCatToApprovalsRequestDTO request) throws Exception {
        boolean deleteResponse = dmCategoryDAO.deleteDmCatToApproval(request.getDmCatToAprovalsPk());
        return deleteResponse;
    }


    /**
     * This method returns the list of login id's that need email notification.
     *
     * @param moduleName
     * @param emailType
     * @param buList
     * @param approvalGrpOrLoginId
     * @return
     */
    public Set<String> getLoginIdsForNotification(EnumTypes.MODULE_NAME moduleName, EnumTypes.EMAIL_TYPE emailType, List<String> buList, String approvalGrpOrLoginId) {
        Set<String> emailAddressesToNotify = new HashSet<>();

        if (moduleName != null && emailType != null && buList != null && approvalGrpOrLoginId != null) {

            List<GApprGroupsToLoginRel> approvalGroupsToLoginIdRelation = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(null, approvalGrpOrLoginId, buList, moduleName.toString(), null);
            if (approvalGroupsToLoginIdRelation != null && approvalGroupsToLoginIdRelation.size() > 0) {
                /**
                 * Logic to handle approval groups
                 */
                for (GApprGroupsToLoginRel apprGroupsToLoginRelation : approvalGroupsToLoginIdRelation) {
                    switch (emailType) {
                        case WARN_USER:
                        case ASSIGN:
                            if ("T".equals(apprGroupsToLoginRelation.getUseAsPrimary())) {
                                String loginIdToNotify = getLoginIdToNotify(moduleName, apprGroupsToLoginRelation.getLoginid());
                                if (loginIdToNotify != null) {
                                    emailAddressesToNotify.add(loginIdToNotify);
                                }
                            }
                            break;
                        case APPROVALS:
                            if ("T".equals(apprGroupsToLoginRelation.getAppliesToApprovals())) {
                                String loginIdToNotify = getLoginIdToNotify(moduleName, apprGroupsToLoginRelation.getLoginid());
                                if (loginIdToNotify != null) {
                                    emailAddressesToNotify.add(loginIdToNotify);
                                }
                            }
                            break;
                        case ESCALATION:
                            if ("T".equals(apprGroupsToLoginRelation.getUseAsEscalation())) {
                                String loginIdToNotify = getLoginIdToNotify(moduleName, apprGroupsToLoginRelation.getLoginid());
                                if (loginIdToNotify != null) {
                                    emailAddressesToNotify.add(loginIdToNotify);
                                }
                            }
                            break;
                        default:
                            throw new IllegalStateException("Unsupported email type :" + emailType);

                    }
                }

            } else {
                /**
                 * Logic to handle login id
                 */
                String loginIdToNotify = getLoginIdToNotify(moduleName, approvalGrpOrLoginId);
                if (loginIdToNotify != null) {
                    emailAddressesToNotify.add(loginIdToNotify);
                }
            }

        }
        return emailAddressesToNotify;
    }

    private String getLoginIdToNotify(EnumTypes.MODULE_NAME moduleName, String loginIdToCheckForNotification) {
        AcIds acidsRec = businessUnitDAO.getAcIds(loginIdToCheckForNotification);
        String loginIdToNotify = null;
        if (acidsRec != null) {
            switch (moduleName) {
                case AM:
                    if ("T".equals(acidsRec.getReceiveAmEmail())) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case CA:
                    if ("T".equals(acidsRec.getReceiveCaEmail())) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case NC:
                    if ("T".equals(acidsRec.getReceiveNcEmail())) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case RI:
                case SI:
                    if ("T".equals(acidsRec.getReceiveRiEmail())) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case DM:
                    if ("T".equals(acidsRec.getReceiveDmEmail())) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case FME:
                    if ("T".equals(acidsRec.getReceiveFmeEmail())) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case RSK:
                    if ("T".equals(acidsRec.getReceiveRskEmail())) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case CM:
                    if ("T".equals(acidsRec.getReceiveCmEmail())) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case APQ:
                    if ("T".equals(acidsRec.getReceiveApqEmail())) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case SFE:
                    if ("T".equals(acidsRec.getReceiveSfeEmail())) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                default:
                    throw new IllegalStateException("Unsupported module name :" + moduleName.toString());

            }

        }
        return loginIdToNotify;
    }
}
