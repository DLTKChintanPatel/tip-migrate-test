// LINT_TAG 8721AF09C3CD9A272422CE844A2995592A8C502794B842D161BB9E00A5230114
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.dao.DmCatToApprovalDAO;
import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.DMCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.DMCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.DmCatToApprovalsRequestDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.Set;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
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

    final static Logger logger = LogManager.getLogger(DMCategoryService.class);

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DMCategoryDAO dmCategoryDAO;
    
    @Autowired
    private DmCatToApprovalDAO dmCatToApprovalDAO;

    @Autowired
    private GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;

    public ResultDTO updateDMCategory(DMCategoryRequestDTO req) throws Throwable {
        ResultDTO response = new ResultDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        DmCategory dmCategory = null;
        DmCatToAprovals dmCatToAprovals = new DmCatToAprovals();
        DmCatToApprovalsRequestDTO dmCatToApprovalsRequestDTO = new DmCatToApprovalsRequestDTO();
        List<DmCatToAprovals> dmCatToAprovalsList = new ArrayList<DmCatToAprovals>();
        boolean isNew = false;
        boolean isApprovalGroupUpdate = false;
        boolean isApprovalGroupNew = false;
        if (req.getDmCategoryPk() != 0) {
            dmCategory = dmCategoryDAO.getDMCategory(buList, req.getDmCategoryPk(), req.getRstatus());
        } else {
            dmCategory = dmCategoryDAO.getDMCategory(buList, req.getDmCategoryPk(), null);
        }

        if (dmCategory == null) {
            dmCategory = new DmCategory();
            PropertyHelper.copyProperties(req, dmCategory);
            if(req.getDmCatToAprovalsList().size()>0){
                int i = 0;
            for(DmCatToAprovals dmCatToApprovals:req.getDmCatToAprovalsList()){
                
                dmCatToApprovals.setDmCategory(req.getDmCategory());
                dmCatToApprovals.setApprovalGroup(req.getDmCatToAprovalsList().get(i).getApprovalGroup());
                dmCatToApprovals.setAsmntOrder(null);
                dmCatToApprovals.setApprovals(req.getDmCatToAprovalsList().get(i).getApprovals());
                dmCatToApprovals.setNotification(req.getDmCatToAprovalsList().get(i).getNotification());
                dmCatToApprovals.setBusinessUnit(req.getDmCatToAprovalsList().get(i).getBusinessUnit());
                isApprovalGroupNew = true;
                dmCatToApprovalDAO.saveOrUpdateDmCatToApproval(dmCatToApprovals, isApprovalGroupNew, false);
                i++;
            }
            }
            
            isNew = true;
            
        } else {
            dmCategory.setDmCategory(req.getDmCategory());
            dmCategory.setDmCategoryDesc(req.getDmCategoryDesc());
            if(req.getDmCatToAprovalsList().size()>0){
                int i = 0;
            for(DmCatToAprovals dmCatToApprovals:req.getDmCatToAprovalsList()){
                if(dmCatToApprovals.getDmCatToAprovalsPk()!=0){
                    dmCatToApprovals.setDmCategory(req.getDmCategory());
                    dmCatToApprovals.setApprovalGroup(req.getDmCatToAprovalsList().get(i).getApprovalGroup());
                    dmCatToApprovals.setAsmntOrder(req.getDmCatToAprovalsList().get(i).getAsmntOrder());
                    dmCatToApprovals.setApprovals(req.getDmCatToAprovalsList().get(i).getApprovals());
                    dmCatToApprovals.setNotification(req.getDmCatToAprovalsList().get(i).getNotification());
                    dmCatToApprovals.setBusinessUnit(req.getDmCatToAprovalsList().get(i).getBusinessUnit());
                    isApprovalGroupNew = false; 
                    dmCatToApprovalDAO.saveOrUpdateDmCatToApproval(dmCatToApprovals, isApprovalGroupNew, false);
                }else{
                    isApprovalGroupNew = true;
                    dmCatToApprovals.setDmCategory(req.getDmCategory());
                    dmCatToApprovals.setApprovalGroup(req.getDmCatToAprovalsList().get(i).getApprovalGroup());
                    dmCatToApprovals.setAsmntOrder(req.getDmCatToAprovalsList().get(i).getAsmntOrder());
                    dmCatToApprovals.setApprovals(req.getDmCatToAprovalsList().get(i).getApprovals());
                    dmCatToApprovals.setNotification(req.getDmCatToAprovalsList().get(i).getNotification());
                    dmCatToApprovals.setBusinessUnit(req.getDmCatToAprovalsList().get(i).getBusinessUnit());
                    dmCatToApprovalDAO.saveOrUpdateDmCatToApproval(dmCatToApprovals, isApprovalGroupNew, false);
                }
                i++;
            }
            }
            if (req.isIsDeleted()) {
                if (req.getRstatus().equals("A")) {
                    dmCategory.setRStatus("I");
                }
                if (req.getRstatus().equals("I")) {
                    dmCategory.setRStatus("A");
                }
            }
        }

        if (req.getRstatus() == null || isNew) {
            dmCategory.setRStatus("A");
        }
        if (req.getAppliesToDmViewer() == null || isNew) {
            dmCategory.setAppliesToDmViewer("F");
        } else if (req.getAppliesToDmViewer() != null) {
            dmCategory.setAppliesToDmViewer(req.getAppliesToDmViewer());
        }

        boolean dmCategoryRes = dmCategoryDAO.saveDMCategory(dmCategory, isNew);
        if (dmCategoryRes) {
            if (req.getDmCategoryPk() != 0) {
                if (req.isIsDeleted()) {
                    if (req.getRstatus().equals("I")) {
                        response.setMessage("RECORD_RE_ACTIVE");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                        response.setSuccess(dmCategoryRes);
                    } else {
                        response.setMessage("RECORD_DELETED");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                        response.setSuccess(dmCategoryRes);
                    }
                } else {
                    response.setMessage("RECORD_UPDATED");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    response.setSuccess(dmCategoryRes);
                }
            } else {
                response.setMessage("RECORD_SAVE");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setSuccess(dmCategoryRes);
            }
        }
        response.setSuccess(dmCategoryRes);
        return response;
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

    public DMCategoryListResponseDTO getDmCategory(DMCategoryRequestDTO req) {
        DMCategoryListResponseDTO response = new DMCategoryListResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        String rstat = req.getRstatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        List<DmCategory> result = dmCategoryDAO.getDMCategory(buList, req.getDmCategory(), req.getDmCategoryDesc(), req.getAppliesToDmViewer(), rstat);

        response.setDmCategoryList(result);

        return response;
    }

    public boolean deleteDmCatToApproval(DmCatToApprovalsRequestDTO request) throws Exception {
        DMCategoryListResponseDTO response = new DMCategoryListResponseDTO();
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
