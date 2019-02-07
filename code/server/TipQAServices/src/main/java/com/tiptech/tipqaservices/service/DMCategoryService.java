// LINT_TAG 5FE1B36AADFC6111E868CA2485102C3C78D2F80FA54D9DD682D4B45454E0545B
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DMCategoryUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmCategoryDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmCategoryUpdateResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.DMCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.DMCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.DmCatToApprovalsRequestDTO;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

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

    //@Autowired
    //private DmCatToApprovalDAO dmCatToApprovalDAO;

    @Autowired
    private GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;

    //#DM CATEGORY CRUDE
    public DMCategoryListResponseDTO getDmCategory(DMCategoryRequestDTO req) {
        DMCategoryListResponseDTO response = new DMCategoryListResponseDTO();

        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        String rstat = req.getRstatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        List<DmCategory> result = dmCategoryDAO.getDMCategoryList(buList,
                req.getDmCategory(),
                req.getDmCategoryDesc(),
                rstat);

        response.setDmCategoryList(result);


        return response;
    }

    public BaseDTO deleteOrReactivateDmCategory(DmCategoryDeleteOrReactivateRequestDTO request) {

        
        //@TODO: ARIF Also the data for the view is needed
        return dmCategoryDAO.deleteOrReactivateDmCategory(request.getDmCategoryPk());
    }

    public DmCategoryUpdateResponseDTO updateDMCategory(DMCategoryUpdateRequestDTO request) throws Throwable {

        DmCategoryUpdateResponseDTO response = new DmCategoryUpdateResponseDTO();
        DmCategory dmCategory = request.getDmCategory();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(dmCategory.getBusinessUnit());
        String rstat = dmCategory.getRStatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        
        
        //Prevent Blank categoty
        if (StringHelper.isNullorEmpty(dmCategory.getDmCategory()) || 
                dmCategory.getDmCategory().trim().isEmpty()) {
            response.setMessage("PLEASE_ENTER_A_DM_CATEGORY_CODE_BEFORE_CONTINUING");
            return response;
        }
        
        
        //Prevent duplicate on new
        if (request.isIsNew()) {
            //Check for duplicate
            List<DmCategory> dmCategoryList = dmCategoryDAO.getDMCategoryList(
                    businessUnits,
                    dmCategory.getDmCategory(),
                    dmCategory.getDmCategoryDesc(),
                    rstat);

            if (!dmCategoryList.isEmpty() && request.isIsNew()) {
                response.setMessage("DUPLICATE_RECORD_EXIST");
                return response;
            }
            
            dmCategory.setRStatus(rstat);
        }

        dmCategoryDAO.saveDMCategory(dmCategory, request.isIsNew());

        //Get again
        List<DmCategory> dmCategoryList = dmCategoryDAO.getDMCategoryList(
                businessUnits,
                dmCategory.getDmCategory(),
                dmCategory.getDmCategoryDesc(),
                rstat);

        if (dmCategoryList.isEmpty()) {
            response.setMessage("ERROR");
            return response;
        }

        response.setDmCategory(dmCategoryList.get(0));
        return response;
//        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
//        DmCategory dmCategory = null;
//        boolean isNew = false;
//        boolean isApprovalGroupNew = false;
//        if (req.getDmCategoryPk() != 0) {
//            dmCategory = dmCategoryDAO.getDMCategory(buList, req.getDmCategoryPk(), req.getRstatus());
//        } else {
//            dmCategory = dmCategoryDAO.getDMCategory(buList, req.getDmCategoryPk(), null);
//        }
//
//        if (dmCategory == null) {
//            dmCategory = new DmCategory();
//            PropertyHelper.copyProperties(req, dmCategory);
//            if (req.getDmCatToAprovalsList().size() > 0) {
//                int i = 0;
//                for (DmCatToAprovals dmCatToApprovals : req.getDmCatToAprovalsList()) {
//
//                    dmCatToApprovals.setDmCategory(req.getDmCategory());
//                    dmCatToApprovals.setApprovalGroup(req.getDmCatToAprovalsList().get(i).getApprovalGroup());
//                    dmCatToApprovals.setAsmntOrder(null);
//                    dmCatToApprovals.setApprovals(req.getDmCatToAprovalsList().get(i).getApprovals());
//                    dmCatToApprovals.setNotification(req.getDmCatToAprovalsList().get(i).getNotification());
//                    dmCatToApprovals.setBusinessUnit("ERP");
//                    isApprovalGroupNew = true;
//                    dmCatToApprovalDAO.saveOrUpdateDmCatToApproval(dmCatToApprovals, isApprovalGroupNew, false);
//                    // dmCatToAprovalsList.add(dmCatToApprovals);
//                    i++;
//                }
//            }
//
//            isNew = true;
//
//        } else {
//            dmCategory.setDmCategory(req.getDmCategory());
//            dmCategory.setDmCategoryDesc(req.getDmCategoryDesc());
//            if (req.getDmCatToAprovalsList().size() > 0) {
//                int i = 0;
//                for (DmCatToAprovals dmCatToApprovals : req.getDmCatToAprovalsList()) {
//                    if (dmCatToApprovals.getDmCatToAprovalsPk() != 0) {
//                        dmCatToApprovals.setDmCategory(req.getDmCategory());
//                        dmCatToApprovals.setApprovalGroup(req.getDmCatToAprovalsList().get(i).getApprovalGroup());
//                        dmCatToApprovals.setAsmntOrder(null);
//                        dmCatToApprovals.setApprovals(req.getDmCatToAprovalsList().get(i).getApprovals());
//                        dmCatToApprovals.setNotification(req.getDmCatToAprovalsList().get(i).getNotification());
//                        dmCatToApprovals.setBusinessUnit("ERP");
//                        isApprovalGroupNew = false;
//                        dmCatToApprovalDAO.saveOrUpdateDmCatToApproval(dmCatToApprovals, isApprovalGroupNew, false);
//                    } else {
//                        isApprovalGroupNew = true;
//                        dmCatToApprovalDAO.saveOrUpdateDmCatToApproval(dmCatToApprovals, isApprovalGroupNew, false);
//                    }
//                    //  dmCatToAprovalsList.add(dmCatToApprovals);
//                    i++;
//                }
//            }
//            if (req.isIsDeleted()) {
//                if (req.getRstatus().equals("A")) {
//                    dmCategory.setRStatus("I");
//                }
//                if (req.getRstatus().equals("I")) {
//                    dmCategory.setRStatus("A");
//                }
//            }
//        }
//
//        if (req.getRstatus() == null || isNew) {
//            dmCategory.setRStatus("A");
//        }
//        if (req.getAppliesToDmViewer() == null || isNew) {
//            dmCategory.setAppliesToDmViewer("F");
//        } else if (req.getAppliesToDmViewer() != null) {
//            dmCategory.setAppliesToDmViewer(req.getAppliesToDmViewer());
//        }
//
//        boolean dmCategoryRes = dmCategoryDAO.saveDMCategory(dmCategory, isNew);
//        if (dmCategoryRes) {
//            if (req.getDmCategoryPk() != 0) {
//                if (req.isIsDeleted()) {
//                    if (req.getRstatus().equals("I")) {
//                        response.setMessage("RECORD_RE_ACTIVE");
//                        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//                        response.setSuccess(dmCategoryRes);
//                    } else {
//                        response.setMessage("RECORD_DELETED");
//                        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//                        response.setSuccess(dmCategoryRes);
//                    }
//                } else {
//                    response.setMessage("RECORD_UPDATED");
//                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//                    response.setSuccess(dmCategoryRes);
//                }
//            } else {
//                response.setMessage("RECORD_SAVE");
//                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//                response.setSuccess(dmCategoryRes);
//            }
//        }
//        response.setSuccess(dmCategoryRes);
    }
    //#END DM CATEGORY CRUDE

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

            List<GApprGroupsToLoginRel> approvalGroupsToLoginIdRelation = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(approvalGrpOrLoginId, buList, moduleName.toString(), null);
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
                default:
                    throw new IllegalStateException("Unsupported module name :" + moduleName.toString());

            }

        }
        return loginIdToNotify;
    }

    public boolean deleteDmCatToApproval(DmCatToApprovalsRequestDTO request) throws Exception {

        boolean deleteResponse = dmCategoryDAO.deleteDmCatToApproval(request.getDmCatToAprovalsPk());

        return deleteResponse;
    }

    public DMCategoryListResponseDTO getDmCategoryList() {
        DMCategoryListResponseDTO response = new DMCategoryListResponseDTO();
        List<DmCategory> dmCategoryList = dmCategoryDAO.getDMCategoryList();
        response.setDmCategoryList(dmCategoryList);
        return response;
    }
}
