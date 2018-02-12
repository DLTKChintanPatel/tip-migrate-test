/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.domain.GSecToApprGrp;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.ValidateApprovedGrpRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateApprovedGrpResponseDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;


@Service(value = "ApprovalGroupService")
@Scope("singleton")
public class ApprovalGroupService {
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private GSetupDAO gSetupDAO;
    
    @Autowired
    private UserDAO userDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;

    public ValidateApprovedGrpResponseDTO validateApprovedGrp(ValidateApprovedGrpRequestDTO req) throws Exception{ 
        ValidateApprovedGrpResponseDTO response = new ValidateApprovedGrpResponseDTO();
        
        if (req.getLoginid().equals(req.getResponsibleForAppr()) && !req.isUserChanged()){
            /** Handles the scenario where the approver is same as the person logged in */
            response.setIsValid(true);
            return response;
        }else{
            //Validate if Login id is same as responsible for approvale. If not then validate if login id is valid member of approval group
            if(isNullorEmpty(req.getLoginid()) || isNullorEmpty(req.getPasswd())){
                response.setIsValid(false);
            }
            else if(req.getResponsibleForAppr().toUpperCase().equals(req.getResponsibleForAppr())){
                if(!this.validateLoginIdOrApprGrp(req.getLoginid(), req.getBusinessUnit(), req.getResponsibleForAppr(), req.getModuleName(), response) && req.isUserChanged()){
                   response  = validateLoginIdAndPassword(req, response); 
                }
            }
            else if(!(req.getResponsibleForAppr().toUpperCase().equals(req.getResponsibleForAppr()))){
                response  = validateLoginIdAndPassword(req, response);
//                /**
//                 * Logic to handle login id
//                 */
//                String loginIdToNotify = getLoginIdToNotify(req.getModuleName(), req.getResponsibleForAppr());
//                Set<String> emailAddressesToNotify = new HashSet<String>();
//                if (loginIdToNotify != null) {
//                    emailAddressesToNotify.add(loginIdToNotify);
//                }
            }
        }
        
        return response;
    }
    
    private ValidateApprovedGrpResponseDTO validateLoginIdAndPassword(ValidateApprovedGrpRequestDTO req, ValidateApprovedGrpResponseDTO response) throws SQLException{
        //Validate login id and password when approving as another user
                AcIds acIds = businessUnitDAO.getAcIds(req.getLoginid());
                if (acIds == null || !req.getLoginid().equals(req.getResponsibleForAppr())) {
                    response.setMessage("Please enter a valid Login ID and Password Combination before continuing");
                    response.setIsValid(false);
                    return response;
                } else if(!"A".equals(acIds.getRStatus()) || !userService.validate(req.getLoginid(), req.getPasswd(), acIds)){
                    response.setMessage("Please enter a valid Login ID and Password Combination before continuing");
                    response.setIsValid(false);
                    businessUnitDAO.setLoginSuccess(req.getLoginid(), false);
                    return response;
                }

                GSetup gSetup = gSetupDAO.getGSetup();
                if (gSetup.getLockLoginCount() > 0L && acIds.getFailedLogins() >= gSetup.getLockLoginCount()) {
                    response.setMessage("'You have attempted to use an invalid password too many times and have been locked out of the system.  Please contact your System Administrator");
                    response.setIsValid(false);
                    return response;
                } 
                businessUnitDAO.setLoginSuccess(req.getLoginid(), true); // need to update table on successful login
                response.setIsValid(true);
                return response;
    }
    
    public boolean validateLoginIdOrApprGrp(String loginId, String businessUnit, String responsibleForAppr, EnumTypes.MODULE_NAME moduleName, ValidateApprovedGrpResponseDTO response){
        boolean isValid = false; 
        List<AcIdSecgrpRel> loginIdToSecurityGrpList = userDAO.getSecurityGrp(loginId, businessUnit);
        List<String> allowedSecurityGroupList = new ArrayList<>();
        Set<String> allowedApprovalGroupsSet = new HashSet<>();
        if(loginIdToSecurityGrpList != null) {
            loginIdToSecurityGrpList.forEach((loginIdToSecurityGrp) -> {
                allowedSecurityGroupList.add(loginIdToSecurityGrp.getSecurityGroup());
            });
        }
        if(!allowedSecurityGroupList.isEmpty()) {
            List<GSecToApprGrp> securityGrpToApprovalGrpList  = userDAO.getApprovalGrp(allowedSecurityGroupList, businessUnit);
            if(securityGrpToApprovalGrpList != null) {
                securityGrpToApprovalGrpList.forEach((securityGrpToApprovalGrp) -> {
                    allowedApprovalGroupsSet.add(securityGrpToApprovalGrp.getApprovalGroup());
                });
            }
        }
        if(allowedApprovalGroupsSet.contains(responsibleForAppr)) {
            /** Handles the case where the logged in user has authority to approve based on security group and approval group relations */
            response.setIsValid(true);
            isValid = true;
        } else {
            Set<String> allowedLoginIdsForApproval = getLoginIdsForNotification(moduleName, EnumTypes.EMAIL_TYPE.APPROVALS, businessUnitService.getBusinessUnitList(businessUnit), responsibleForAppr);
            if(allowedLoginIdsForApproval != null && allowedLoginIdsForApproval.contains(loginId)) {
                /** Handles the case where the logged in user has authority to approve based on approval group to login relation */
                response.setIsValid(true);
                isValid = true;
            }else{
                response.setIsValid(false);
            }
        }
        
        return isValid;
    } 
    
    /**
     * This method returns the list of login id's that need email notification.
     * @param moduleName
     * @param emailType
     * @param buList
     * @param approvalGrpOrLoginId
     * @return 
     */
    public Set<String> getLoginIdsForNotification(EnumTypes.MODULE_NAME moduleName, EnumTypes.EMAIL_TYPE emailType, List<String> buList, String approvalGrpOrLoginId) {
        Set<String> emailAddressesToNotify = new HashSet<String>();

        if (moduleName != null && emailType != null && buList != null && approvalGrpOrLoginId != null) {

            List<GApprGroupsToLoginRel> approvalGroupsToLoginIdRelation = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(approvalGrpOrLoginId, buList, moduleName.toString());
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
                default:
                    throw new IllegalStateException("Unsupported module name :" + moduleName.toString());

            }

        }
        return loginIdToNotify;
    }
}
