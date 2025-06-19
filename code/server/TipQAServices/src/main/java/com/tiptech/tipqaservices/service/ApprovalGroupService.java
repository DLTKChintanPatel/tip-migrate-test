// LINT_TAG DBDFEB687A21F67020126BFA6D2C52E182702AB232122A8BDBC0051DA765F773
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.ProgramDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.domain.GApprGrpSuppRel;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GSecToApprGrp;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.NcProLog;
import com.tiptech.tipqadatamodel.domain.NcProgramToLogin;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.ApprGrSuppRelAddDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApprGrSuppRelRecordDTO;
import com.tiptech.tipqadatamodel.dto.ApprGroupsOverviewDTO;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupSuppRelDTO;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupSuppRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupSuppRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGroupLoginRelDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.ApprGroupsListResponseDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsLoginRelationResponseDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsOverviewResponseDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsRelUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsRequestDTO;
import com.tiptech.tipqaservices.dto.ApprovalGroupRequestDTO;
import com.tiptech.tipqaservices.dto.ApprovalGroupResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.ValidateApprovedGrpRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateApprovedGrpResponseDTO;
import com.tiptech.tipqaservices.dto.ValidatePermissionToDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ValidatePermissionToDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.removeApprGroupRelRequestDTO;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service( value = "ApprovalGroupService" )
@Scope( "singleton" )
public class ApprovalGroupService {

    final static Logger logger = LogManager.getLogger(ApprovalGroupService.class);

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    private GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UserService userService;

    @Autowired
    private AccessControlDAO accessControlDao;

    @Autowired
    private SecurityDAO securityDao;

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private ProgramDAO programDAO;

    @Autowired
    private ProjectDAO projectDAO;
    
    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Autowired
    private DashboardService dashboardService;

    public ValidateApprovedGrpResponseDTO validateApprovedGrp ( ValidateApprovedGrpRequestDTO req ) throws Throwable {
        ValidateApprovedGrpResponseDTO response = new ValidateApprovedGrpResponseDTO();

    if (req.getLoginid().equals(req.getResponsibleForAppr())) {
        /** Handles the scenario where the approver is same as the person logged in */
        if (!req.isUserChanged() || req.isSamlUser()) {
            response.setIsValid(true);
        } else {
            response = validateLoginIdAndPassword(req, response);
        }
        return response;
    } else {
        //Validate if Login id is same as responsible for approval. If not then validate if login id is valid member of approval group
        if (req.getResponsibleForAppr().toUpperCase().equals(req.getResponsibleForAppr())) {
            // FIXED: Separate approval validation from password validation
            boolean hasApprovalPermission = this.validateLoginIdOrApprGrp(req.getLoginid(),
                    req.getBusinessUnit(),
                    req.getResponsibleForAppr(),
                    req.getModuleName(), response, req.getModuleSn());
            if (hasApprovalPermission) {
                if (req.isUserChanged()) {
                    // User changed - need password validation
                    if (!req.isSamlUser()) {
                        response = validateLoginIdAndPassword(req, response);
                    } else {
                        response.setIsValid(true);
                    }
                } else {
                    // User didn't change - approval permission is sufficient
                    response.setIsValid(true);
                }
            }
            // If hasApprovalPermission is false, response.setIsValid(false) was already set in validateLoginIdOrApprGrp
        } else {
            //NC program to ncr
            if (EnumTypes.MODULE_NAME.NC == req.getModuleName() && req.getModuleSn() != 0 &&
                    this.ncNcrApprovalCheck(req.getLoginid(), req.getBusinessUnit(), req.getModuleSn())) {
                response.setIsValid(Boolean.TRUE);
                if (!req.isSamlUser()) {
                    response = validateLoginIdAndPassword(req, response);
                } else {
                    response.setIsValid(true);
                }
            } else {
                response.setIsValid(Boolean.FALSE);
            }
        }
    }
    return response;
}
    private ValidateApprovedGrpResponseDTO validateLoginIdAndPassword ( ValidateApprovedGrpRequestDTO req, ValidateApprovedGrpResponseDTO response ) throws Throwable {
        //Validate login id and password when approving as another user
        AcIds acIds = businessUnitDAO.getAcIds( req.getLoginid() );
//                if (acIds == null || !req.getLoginid().equals(req.getResponsibleForAppr())) {
//                    response.setMessage("Please enter a valid Login ID and Password Combination before continuing");
//                    response.setIsValid(false);
//                    return response;
//                } else
        if ( !"A".equals( acIds.getRStatus() ) || !userService.validate( req.getLoginid(), req.getPasswd(), acIds ) ) {
            response.setMessage( "Please enter a valid Login ID and Password Combination before continuing" );
            response.setIsValid( false );
            businessUnitDAO.setLoginSuccess( req.getLoginid(), false );
            return response;
        }

        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        if ( gSetup.getLockLoginCount() > 0L && acIds.getFailedLogins() >= gSetup.getLockLoginCount() ) {
            response.setMessage( "'You have attempted to use an invalid password too many times and have been locked out of the system.  Please contact your System Administrator" );
            response.setIsValid( false );
            return response;
        }
        businessUnitDAO.setLoginSuccess( req.getLoginid(), true ); // need to updateRelation table on successful login
        response.setIsValid( true );
        return response;
    }

    private Set<String> getApprovalGroupsBySecurityGroup ( String loginId, String businessUnit ) {
        List<AcIdSecgrpRel> loginIdToSecurityGrpList = userDAO.getSecurityGrp( loginId, businessUnit );
        List<String> allowedSecurityGroupList = new ArrayList<>();
        Set<String> allowedApprovalGroupsSet = new HashSet<>();
        if ( loginIdToSecurityGrpList != null ) {
            loginIdToSecurityGrpList.forEach( ( loginIdToSecurityGrp ) -> {
                allowedSecurityGroupList.add( loginIdToSecurityGrp.getSecurityGroup() );
            } );
        }
        if ( !allowedSecurityGroupList.isEmpty() ) {
            List<GSecToApprGrp> securityGrpToApprovalGrpList = userDAO.getApprovalGrp( allowedSecurityGroupList, businessUnit );
            if ( securityGrpToApprovalGrpList != null ) {
                securityGrpToApprovalGrpList.forEach( ( securityGrpToApprovalGrp ) -> {
                    allowedApprovalGroupsSet.add( securityGrpToApprovalGrp.getApprovalGroup() );
                } );
            }
        }
        return allowedApprovalGroupsSet;
    }
    public boolean validateLoginIdOrApprGrp(String loginId, String businessUnit, String responsibleForAppr,
                                            EnumTypes.MODULE_NAME moduleName, ValidateApprovedGrpResponseDTO response,
                                            long moduleSn) {
        boolean isValid = false;

        // STEP 1: Check direct Login ID to Approval Group relationship (NEW!)
        if (!isValid && (EnumTypes.MODULE_NAME.SFE == moduleName || moduleName == null)) {
            if (gApprGroupsToLoginRelDAO.isLoginIdValidForApprovalGroup(loginId, responsibleForAppr, businessUnit, String.valueOf(EnumTypes.MODULE_NAME.SFE))) {
                response.setIsValid(true);
                isValid = true;
                return isValid; // Early return on success
            }
        }

        // STEP 2: Check via Security Groups (existing logic)
        Set<String> allowedApprovalGroupsSet = this.getApprovalGroupsBySecurityGroup(loginId, businessUnit);
        if (allowedApprovalGroupsSet.contains(responsibleForAppr)) {
            response.setIsValid(true);
            isValid = true;
        } else {
            // STEP 3: Check via Notification/Direct Assignment (existing fallback)
            Set<String> allowedLoginIdsForApproval = getLoginIdsForNotification(null, moduleName,
                    EnumTypes.EMAIL_TYPE.APPROVALS, businessUnitService.getBusinessUnitList(businessUnit),
                    responsibleForAppr);
            if (allowedLoginIdsForApproval != null && allowedLoginIdsForApproval.contains(loginId)) {
                response.setIsValid(true);
                isValid = true;
            } else {
                response.setIsValid(false);
            }

            // STEP 4: NC program to ncr check (existing logic)
            if (!isValid && EnumTypes.MODULE_NAME.NC == moduleName && moduleSn != 0) {
                isValid = ncNcrApprovalCheck(loginId, businessUnit, moduleSn);
                response.setIsValid(isValid);
            }
        }

        return isValid;
    }

    public boolean ncNcrApprovalCheck(String loginId, String businessUnit, long moduleSn) {
        boolean isValid = false;
        Nonconform nonconform = nonconformanceDAO.getNonconformance(moduleSn, businessUnit);
        List<String> ncrLoginIds = new ArrayList<>();
        if(!isNullorEmpty(nonconform.getNcProgramcode())){
            GProgramCode programCode = programDAO.getProgram(nonconform.getNcProgramcode(), businessUnitService.getBusinessUnitList( businessUnit ));
            if(programCode != null && !isNullorEmpty(programCode.getUseProgramMrbAppr()) && "T".equals(programCode.getUseProgramMrbAppr())) {
                List<NcProgramToLogin> programList = nonconformanceDAO.getProgramToNCRRelation(businessUnitService.getBusinessUnitList( businessUnit ), nonconform.getNcProgramcode());
                for(NcProgramToLogin ls : programList){
                    ncrLoginIds.add(ls.getLoginid());
                }
            } else if (programCode == null || isNullorEmpty(programCode.getProgramCode())) {
                isValid = false;
            }
        }
        if(!isNullorEmpty(nonconform.getNcProject())){
            GProject projectCode = projectDAO.getProject(nonconform.getNcProject(), businessUnitService.getBusinessUnitList( businessUnit ));
            if(projectCode != null && !isNullorEmpty(projectCode.getUseProjMrbAppr()) && "T".equals(projectCode.getUseProjMrbAppr())) {
                List<NcProLog> projectList = nonconformanceDAO.getProjectToNCRRelation(businessUnitService.getBusinessUnitList( businessUnit ), nonconform.getNcProject());
                for(NcProLog ls : projectList){
                    ncrLoginIds.add(ls.getLoginid());
                }
            } else if (projectCode == null || isNullorEmpty(projectCode.getProject())) {
                isValid = false;
            }
        }
        if(ncrLoginIds.contains(loginId) ){
            isValid = true;
        }
        return isValid;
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
    public Set<String> getLoginIdsForNotification (Session session, EnumTypes.MODULE_NAME moduleName, EnumTypes.EMAIL_TYPE emailType, List<String> buList, String approvalGrpOrLoginId ) {
        Set<String> emailAddressesToNotify = new HashSet<>();

        if ( moduleName != null && emailType != null && buList != null && approvalGrpOrLoginId != null ) {

            List<GApprGroupsToLoginRel> approvalGroupsToLoginIdRelation = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(session, approvalGrpOrLoginId, buList, moduleName.toString(), null );
            if ( approvalGroupsToLoginIdRelation != null && approvalGroupsToLoginIdRelation.size() > 0 ) {
                /**
                 * Logic to handle approval groups
                 */
                for ( GApprGroupsToLoginRel apprGroupsToLoginRelation : approvalGroupsToLoginIdRelation ) {
                    switch ( emailType ) {
                        case WARN_USER:
                        case ASSIGN:
                            if ( "T".equals( apprGroupsToLoginRelation.getUseAsPrimary() ) ) {
                                String loginIdToNotify = getLoginIdToNotify(session, moduleName, apprGroupsToLoginRelation.getLoginid() );
                                if ( loginIdToNotify != null ) {
                                    emailAddressesToNotify.add( loginIdToNotify );
                                }
                            }
                            break;
                        case APPROVALS:
                            if ( "T".equals( apprGroupsToLoginRelation.getAppliesToApprovals() ) ) {
                                String loginIdToNotify = getLoginIdToNotify(session, moduleName, apprGroupsToLoginRelation.getLoginid() );
                                if ( loginIdToNotify != null ) {
                                    emailAddressesToNotify.add( loginIdToNotify );
                                }
                            }
                            break;
                        case ESCALATION:
                            if ( "T".equals( apprGroupsToLoginRelation.getUseAsEscalation() ) ) {
                                String loginIdToNotify = getLoginIdToNotify(session, moduleName, apprGroupsToLoginRelation.getLoginid() );
                                if ( loginIdToNotify != null ) {
                                    emailAddressesToNotify.add( loginIdToNotify );
                                }
                            }
                            break;
                        default:
                            throw new IllegalStateException( "Unsupported email type :" + emailType );

                    }
                }

            } else {
                /**
                 * Logic to handle login id
                 */
                String loginIdToNotify = getLoginIdToNotify(session, moduleName, approvalGrpOrLoginId );
                if ( loginIdToNotify != null ) {
                    emailAddressesToNotify.add( loginIdToNotify );
                }
            }

        }
        return emailAddressesToNotify;
    }

    public String getLoginIdToNotify (Session session, EnumTypes.MODULE_NAME moduleName, String loginIdToCheckForNotification ) {
        AcIds acidsRec = null;
        if(session == null){
            acidsRec = businessUnitDAO.getAcIds(loginIdToCheckForNotification );
        }
        else{
            acidsRec = businessUnitDAO.getAcIds(session,  loginIdToCheckForNotification );
        }

        String loginIdToNotify = null;
        if ( acidsRec != null ) {
            switch ( moduleName ) {
                case AM:
                    if ( "T".equals( acidsRec.getReceiveAmEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case CA:
                    if ( "T".equals( acidsRec.getReceiveCaEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case NC:
                    if ( "T".equals( acidsRec.getReceiveNcEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case RI:
                case SI:
                    if ( "T".equals( acidsRec.getReceiveRiEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case DM:
                    if ( "T".equals( acidsRec.getReceiveDmEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case CH:
                    if ( "T".equals( acidsRec.getReceiveChEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case GT:
                    if ( "T".equals( acidsRec.getReceiveGtEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case SPR:
                    if ( "T".equals( acidsRec.getReceiveSprEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case FME:
                    if ( "T".equals( acidsRec.getReceiveFmeEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case RSK:
                    if ( "T".equals( acidsRec.getReceiveRskEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case CM:
                    if ( "T".equals( acidsRec.getReceiveCmEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case APQ:
                    if ( "T".equals( acidsRec.getReceiveApqEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case SFE:
                    if ( "T".equals( acidsRec.getReceiveSfeEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case SPC:
                    loginIdToNotify = loginIdToCheckForNotification;
                    break;
                default:
                    throw new IllegalStateException( "Unsupported module name :" + moduleName.toString() );

            }

        }
        return loginIdToNotify;
    }

    public Map<String, Set<String>> getAllApprovalGrousByLoginId ( String loginId, String businessUnit ) {
        Map<String, Set<String>> approvalGrpByModule = new HashMap<>();
        this.initEmptyApprGrpByModule( approvalGrpByModule );
        //Get security group to approval group relation and add them into approvalGrpByModule
        Set<String> allowedApprovalGroupsSet = this.getApprovalGroupsBySecurityGroup( loginId, businessUnit );
        for ( String approvalGrp : allowedApprovalGroupsSet ) {
            approvalGrpByModule.keySet().forEach( ( moduleName ) -> {
                Set<String> approvalGrps = approvalGrpByModule.get( moduleName );
                approvalGrps.add( approvalGrp );
                approvalGrpByModule.put( moduleName, approvalGrps );
            } );
        }
        //Get login id to approval group relation and add them into approvalGrpByModule
        List<GApprGroupsToLoginRel> approvalGroupsToLoginIdRelation = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelByLoginId( loginId, businessUnitService.getBusinessUnitList( businessUnit ) );
        for ( GApprGroupsToLoginRel approvalGrpToLoginIdRel : approvalGroupsToLoginIdRelation ) {
            Set<String> approvalGrps = approvalGrpByModule.get( approvalGrpToLoginIdRel.getAppliesToModule() );
            approvalGrps.add( approvalGrpToLoginIdRel.getApprovalGroup() );
            approvalGrpByModule.put( approvalGrpToLoginIdRel.getAppliesToModule(), approvalGrps );
        }
        return approvalGrpByModule;
    }

    private void initEmptyApprGrpByModule ( Map<String, Set<String>> approvalGrpByModule ) {
        approvalGrpByModule.put( EnumTypes.MODULE_NAME.AM.toString(), new HashSet<>() );
        approvalGrpByModule.put( EnumTypes.MODULE_NAME.CA.toString(), new HashSet<>() );
        approvalGrpByModule.put( EnumTypes.MODULE_NAME.CH.toString(), new HashSet<>() );
        approvalGrpByModule.put( EnumTypes.MODULE_NAME.DM.toString(), new HashSet<>() );
        approvalGrpByModule.put( EnumTypes.MODULE_NAME.NC.toString(), new HashSet<>() );
        approvalGrpByModule.put( EnumTypes.MODULE_NAME.SPR.toString(), new HashSet<>() );
        approvalGrpByModule.put( EnumTypes.MODULE_NAME.TM.toString(), new HashSet<>() );
        approvalGrpByModule.put( EnumTypes.MODULE_NAME.IP.toString(), new HashSet<>() );
        approvalGrpByModule.put( EnumTypes.MODULE_NAME.APQ.toString(), new HashSet<>() );
        approvalGrpByModule.put( EnumTypes.MODULE_NAME.RI.toString(), new HashSet<>() );
        approvalGrpByModule.put( EnumTypes.MODULE_NAME.FME.toString(), new HashSet<>() );;
        approvalGrpByModule.put( EnumTypes.MODULE_NAME.RSK.toString(), new HashSet<>() );
        approvalGrpByModule.put( EnumTypes.MODULE_NAME.CM.toString(), new HashSet<>() );
        approvalGrpByModule.put( EnumTypes.MODULE_NAME.SFE.toString(), new HashSet<>() );
    }

    public List<String> getApprovalGroupsModulePrimaryUsers ( String group, String businessUnit, String module ) {
        List<String> response = new ArrayList<>();

        List<GApprGroupsToLoginRel> tempList = gApprGroupsToLoginRelDAO.getApprovalGroupModulePrimary( group, businessUnit, module );

        for ( GApprGroupsToLoginRel rec : tempList ) {
            response.add( rec.getLoginid() );
        }

        return response;
    }

    public ApprGroupsListResponseDTO getApprovalGroupsList(ApprGroupsRequestDTO req) {
        ApprGroupsListResponseDTO response = new ApprGroupsListResponseDTO();
        List<String> buList;
        if(req.getQueryLbu()){
            buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        String rstat = req.getRStatus();
        if(StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }

        List<GApprGroups> result = gApprovalGroupsDAO.getApprovalGroups(buList, req.getApprovalGroup(), req.getGroupName(), req.getForceLoginidUse(), req.getSendReminderEmail(), rstat, req.getSupplierNumber(), req.getSiteCode());

        response.setGroupList(result);

        return response;
    }

    public ApprGroupsLoginRelationResponseDTO getApprovalGroupsToLoginRelList(ApprGroupsRequestDTO req) {
        ApprGroupsLoginRelationResponseDTO response = new ApprGroupsLoginRelationResponseDTO();

        List<String> buList;

        if(req.getQueryLbu()){
            buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            if(userInfo!= null && userInfo.getBusinessUnit() != null && req.getModule() != null && !userInfo.getBusinessUnit().equals(req.getBusinessUnit()) && (req.getModule().equals(EnumTypes.MODULE_NAME.CA.toString()) || req.getModule().equals(EnumTypes.MODULE_NAME.NC.toString())) ) {
                buList.add(userInfo.getBusinessUnit());
            }
        }

        List<GApprGroupsToLoginRel> result = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(req.getApprovalGroup(), buList);
        setFirstAndLastNameForApprGroupsToLoginRelation(result);
        response.setRelations(result);

        return response;
    }

    public ResultDTO updateApprovalGroup(ApprGroupsRequestDTO req) throws Exception {
        ResultDTO response = new ResultDTO();
        if (req.isIsCreating() || req.isReactivating()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(GApprGroups.class,
                    "approvalGroup", req.getApprovalGroup(), req.getBusinessUnit(), req.isIsCreating(), req.isReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        
        GApprGroups group = null;
        if (req.isIsCreating()) {
            group = new GApprGroups();
            PropertyHelper.copyProperties(req, group);
        } else {
            List<String> buList = Arrays.asList(req.getBusinessUnit());
            group = gApprovalGroupsDAO.getGApprovalGroups(buList, req.getApprovalGroup(), null);
            if(req.getBeingUpdatedFromAgent()) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage("Duplicate Approval Group Already Exists.");
                return response;
            }
            group.setGroupName(req.getGroupName());
            if(req.getForceLoginidUse() != null) {
                group.setForceLoginidUse(req.getForceLoginidUse());
            }
            if(req.getSendReminderEmail() != null) {
                group.setSendReminderEmail(req.getSendReminderEmail());
            }
        }
        if(req.getRStatus() == null || req.isIsCreating()) {
            group.setRStatus("A");
        } else if(req.getRStatus() != null) {
            group.setRStatus(req.getRStatus());
        }
        if(req.getForceLoginidUse().equalsIgnoreCase("T")) {
            boolean apprInSecurity = apprAssociatedToSecurity(req.getApprovalGroup(), req.getBusinessUnit());
            if (!apprInSecurity) {
                response.setMessage("CANNOT_FORCE_LOGIN_ID_TO_BE_USED_SECURITY");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
            if (apprInSecurity && !hasLoginIdInApproval(req.getApprovalGroup(),req.getBusinessUnit())) {
                response.setMessage("CANNOT_FORCE_LOGIN_ID_TO_BE_USED");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            } else {
                boolean res = gApprovalGroupsDAO.saveGAppGroups(group, req.isIsCreating());
                response.setSuccess(res);
            }
        } else {
            boolean res = gApprovalGroupsDAO.saveGAppGroups(group, req.isIsCreating());
            response.setSuccess(res);
        }
        if (response.isSuccess() && "I".equals(req.getRStatus())) {
            dashboardService.decreaseCallBoardCountBasedOnApprovalGrp(req.getApprovalGroup(), req.getBusinessUnit());
        }
        return response;
    }

    public boolean apprAssociatedToSecurity(String approvalGroup, String businessUnit) {
        boolean isAssociated = false;
        List<GSecToApprGrp> gSecToApprList = securityDao.getSecGrpAssociatedToApprovalGrp(approvalGroup, businessUnit);
        if(!isNull(gSecToApprList) && !gSecToApprList.isEmpty()) {
            isAssociated = true;
        }
        return isAssociated;
    }

    public boolean hasLoginIdInApproval (String approvalGroup, String businessUnit ) {
        boolean hasLoginId = false;
        List<GSecToApprGrp> gSecToApprList = securityDao.getSecGrpAssociatedToApprovalGrp(approvalGroup, businessUnit);
        for (GSecToApprGrp rel : gSecToApprList) {
            List<SecGroupLoginRelDTO> loginIdList = securityDao.getSecGrpToLoginIdList(rel.getSecurityGroup(), businessUnit);
            if(!isNull(loginIdList) && !loginIdList.isEmpty()){
                hasLoginId = true;
                break;
            }
        }
        return hasLoginId;
    }

    public ResultDTO removeGApprGroupsToLoginRel(removeApprGroupRelRequestDTO req) throws Throwable {
        ResultDTO response = new ResultDTO();
        boolean result = gApprGroupsToLoginRelDAO.deleteGApprGroupsToLoginRel(req.getApprovalGroup(), req.getBusinessUnit(), req.getAppliesToModule(), req.getLoginid());
        if(result) {}
        return response;
    }

    public String canLoginIdReceiveEmail( String moduleId, AcIds loginIdObj ) {
        String result = "F";
        switch(moduleId) {
            case "AM":
                result = loginIdObj.getReceiveAmEmail();
                break;
            case "CA":
                result = loginIdObj.getReceiveCaEmail();
                break;
            case "CH":
                result = loginIdObj.getReceiveChEmail();
                break;
            case "DM":
                result = loginIdObj.getReceiveDmEmail();
                break;
            case "NC":
                result = loginIdObj.getReceiveNcEmail();
                break;
            case "RI":
                result = loginIdObj.getReceiveRiEmail();
                break;
            case "SPR":
                result = loginIdObj.getReceiveSprEmail();
                break;
            case "TM":
                result = loginIdObj.getReceiveTmEmail();
                break;
            case "GT":
                result = loginIdObj.getReceiveGtEmail();
                break;
            case "APQ":
                result = loginIdObj.getReceiveApqEmail();
                break;
            case "RSK":
                result = loginIdObj.getReceiveRskEmail();
                break;
            case "FME":
                result = loginIdObj.getReceiveFmeEmail();
                break;
            case "CM":
                result = "T";   // todo: Need to remove this line and un-comment the line below.
                //result = loginIdObj.getReceiveCmEmail();
                break;
            case "SFE":
                result = loginIdObj.getReceiveSfeEmail();
                break;
            default:
                break;
        }
        return result;
    }

    public ApprGroupsLoginRelationResponseDTO updateGApprGroupsToLoginRel(ApprGroupsRelUpdateRequestDTO req) throws Throwable {

        ApprGroupsLoginRelationResponseDTO response = new ApprGroupsLoginRelationResponseDTO();
        List<String> invalidLoginIds = new ArrayList<>();

        String modBy = userInfo.getLoginId();
        Date now = dateUtils.getCurrentUTCDate();
        for (int i = 0; i < req.getRelations().size(); i++) {
            AcIds loginIdObj = accessControlDao.getLoginId(req.getRelations().get(i).getLoginid());
            if (!isNull(loginIdObj)) {
                if(isNullorEmpty(loginIdObj.getEmail()) || "F".equals(this.canLoginIdReceiveEmail(req.getAppliesToModule(), loginIdObj))) {
                    invalidLoginIds.add(loginIdObj.getLoginid());
                    response.setMessage("LOGIN_ID_NOT_CONFIGURED");
                } else {
                    GApprGroupsToLoginRel rec = req.getRelations().get(i);
                    boolean isNew = rec.getGApprGroupsToLoginRelPk() == 0? true : false;
                    rec.setWhoModified(modBy);
                    rec.setDateModified(now);
                    if(isNew) {
                        rec.setAppliesToModule(req.getAppliesToModule());
                        rec.setBusinessUnit(req.getBusinessUnit());
                        rec.setApprovalGroup(req.getApprovalGroup());
                        rec.setLoginid(rec.getLoginid());
                    }
                    if ( "T".equals(rec.getUseAsEscalation()) ) {
                        // clear existing
                        gApprGroupsToLoginRelDAO.clearUseForEscalation(req.getApprovalGroup(), req.getBusinessUnit(), req.getAppliesToModule(), rec.getLoginid());
                        rec.setUseAsEscalation("T");
                    } else if(isNullorEmpty(rec.getUseAsEscalation())) {
                        rec.setUseAsEscalation("F");
                    }
                    if(isNullorEmpty(rec.getAppliesToApprovals())) {
                        rec.setAppliesToApprovals("F");
                    }
                    if("T".equals(rec.getUseAsPrimary())) {
                        // clear existing
                        //removed because you can manually allow multiple primary.
                        //gApprGroupsToLoginRelDAO.clearUseAsPrimary(req.getApprovalGroup(), req.getBusinessUnit(), req.getAppliesToModule(), rec.getLoginid());
                        rec.setUseAsPrimary("T");
                    } else if(isNullorEmpty(rec.getUseAsPrimary())) {
                        rec.setUseAsPrimary("F");
                    }
                    gApprGroupsToLoginRelDAO.saveOrUpdate(rec);
                }
            } else {
                response.setMessage("ENTER_VALID_LOGIN_ID");
            }
        }
        if(isNullorEmpty(response.getMessage())) {
//            List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            ApprGroupsRequestDTO req2 = new ApprGroupsRequestDTO();
            req2.setBusinessUnit(req.getBusinessUnit());
            req2.setApprovalGroup(req.getApprovalGroup());
            response.setRelations(getApprovalGroupsToLoginRelList(req2).getRelations());
//            List<GApprGroupsToLoginRel> result = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(req.getApprovalGroup(), buList);
//            response.setRelations(result);
        } else {
            response.setInvalidLoginIds(invalidLoginIds);
        }
        return response;
    }

    public ApprGroupsOverviewResponseDTO getApprGroupsOverview(ApprGroupsRequestDTO req) throws Throwable {
        ApprGroupsOverviewResponseDTO response = new ApprGroupsOverviewResponseDTO();

        List<ApprGroupsOverviewDTO> res = gApprGroupsToLoginRelDAO.getApprGroupsOverview(req.getApprovalGroup(), req.getBusinessUnit());
        response.setApprovalGroupRelOverview(res);

        return response;
    }

    public ApprGroupsOverviewResponseDTO getApprGroupsIds(ApprGroupsRequestDTO req) {
        ApprGroupsOverviewResponseDTO response = new ApprGroupsOverviewResponseDTO();
        List<ApprGroupsOverviewDTO> res = new ArrayList<>();
//                gApprGroupsToLoginRelDAO.getApprGroupsIds(req.getApprovalGroup(), req.getModule(), req.getBusinessUnit(), req.isApproval());
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        Set<String> loginIdSet = new HashSet<>();
        if(!isNullorEmpty(req.getModule())) {
            List<GApprGroupsToLoginRel> gApprGroupsRelRecords = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(null,
                    req.getApprovalGroup(), buList, req.getModule(), req.isApproval()? "T": null);
            if (gApprGroupsRelRecords != null) {
                for (GApprGroupsToLoginRel relation : gApprGroupsRelRecords) {
                    if (!loginIdSet.contains(relation.getLoginid())) {
                        loginIdSet.add(relation.getLoginid());
                        AcIds acIds = userDAO.getAcIds(relation.getLoginid());
                        ApprGroupsOverviewDTO rec = new ApprGroupsOverviewDTO();
                        if(acIds != null) {
                            rec.setFirstname(acIds.getFirstname());
                            rec.setLastname(acIds.getLastname());
                            rec.setPhone(acIds.getPhone());
                            rec.setPhoneExtension(acIds.getPhoneExtension());
                            rec.setEmail(acIds.getEmail());
                            AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(relation.getLoginid(), req.getBusinessUnit());
                            if(acIdsBum != null) {
                                rec.setPersonnelTitle(acIdsBum.getPersonnelTitle());
                            }
                        }
                        rec.setLoginid(relation.getLoginid());
                        rec.setBusinessUnit(req.getBusinessUnit());
                        res.add(rec);
                    }
                }
            }
        }

        List<GSecToApprGrp> gSecToApprList = securityDao.getSecGrpAssociatedToApprovalGrp(req.getApprovalGroup(), req.getBusinessUnit());
        if (gSecToApprList != null && !gSecToApprList.isEmpty()) {
            for (GSecToApprGrp rel : gSecToApprList) {
                List<SecGroupLoginRelDTO> loginIdList = securityDao.getSecGrpToLoginIdList(rel.getSecurityGroup(), req.getBusinessUnit());
                if(!isNull(loginIdList) && !loginIdList.isEmpty()){
                    for(SecGroupLoginRelDTO secToLoginId : loginIdList){
                        if(!loginIdSet.contains(secToLoginId.getLoginId())){
                            loginIdSet.add(secToLoginId.getLoginId());
                            ApprGroupsOverviewDTO rec = new ApprGroupsOverviewDTO();
                            rec.setFirstname(secToLoginId.getFirstName());
                            rec.setLastname(secToLoginId.getLastName());
                            rec.setLoginid(secToLoginId.getLoginId());
                            rec.setBusinessUnit(req.getBusinessUnit());
                            rec.setPhone(secToLoginId.getPhone());
                            rec.setPhoneExtension(secToLoginId.getPhoneExtension());
                            rec.setEmail(secToLoginId.getEmail());
                            rec.setPersonnelTitle(secToLoginId.getPersonnelTitle());
                            res.add(rec);
                        }
                    }
                }
            }
        }
        response.setApprovalGroupRelOverview(res);
        return response;
    }

    public List<GApprGroupsToLoginRel> getUniqueLoginIdForApprovalGroupUsingOnlyModule(String approvalGroup,
                                                                                       List<String> buList,
                                                                                       String module,
                                                                                       String businessUnit,
                                                                                       boolean appliesToApprovalOnly,
                                                                                       Set<String> loginIdSet) {
        List<GApprGroupsToLoginRel> respList = new ArrayList<>();
        List<GApprGroupsToLoginRel> gApprGroupsRelRecords = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(null,
                approvalGroup, buList, module, appliesToApprovalOnly ? "T" : null);
        if (gApprGroupsRelRecords != null) {
            for (GApprGroupsToLoginRel relation : gApprGroupsRelRecords) {
                if (!loginIdSet.contains(relation.getLoginid())) {
                    loginIdSet.add(relation.getLoginid());
                    AcIds acIds = userDAO.getAcIds(relation.getLoginid());
                    GApprGroupsToLoginRel rec = new GApprGroupsToLoginRel();
                    rec.setFirstName(acIds.getFirstname());
                    rec.setLastName(acIds.getLastname());
                    rec.setLoginid(relation.getLoginid());
                    rec.setBusinessUnit(businessUnit);
                    rec.setApprovalGroup(approvalGroup);
                    respList.add(rec);
                }
            }
        }
        return respList;
    }

    public List<GApprGroupsToLoginRel> getUniqueLoginIdForApprovalGroupUsingOnlySecurtityGroup(String approvalGroup,
                                                                                               String businessUnit,
                                                                                               Set<String> loginIdSet) {
        List<GApprGroupsToLoginRel> respList = new ArrayList<>();
        List<GSecToApprGrp> gSecToApprList = securityDao.getSecGrpAssociatedToApprovalGrp(approvalGroup, businessUnit);
        if (gSecToApprList != null && !gSecToApprList.isEmpty()) {
            for (GSecToApprGrp rel : gSecToApprList) {
                List<SecGroupLoginRelDTO> loginIdList = securityDao.getSecGrpToLoginIdList(rel.getSecurityGroup(), businessUnit);
                if (!isNull(loginIdList) && !loginIdList.isEmpty()) {
                    for (SecGroupLoginRelDTO secToLoginId : loginIdList) {
                        if (!loginIdSet.contains(secToLoginId.getLoginId())) {
                            loginIdSet.add(secToLoginId.getLoginId());
                            GApprGroupsToLoginRel rec = new GApprGroupsToLoginRel();
                            rec.setFirstName(secToLoginId.getFirstName());
                            rec.setLastName(secToLoginId.getLastName());
                            rec.setLoginid(secToLoginId.getLoginId());
                            rec.setBusinessUnit(businessUnit);
                            rec.setApprovalGroup(approvalGroup);
                            respList.add(rec);
                        }
                    }
                }
            }
        }
        return respList;
    }

    /**
     * @param req                   contains the business unit, the approval group and the module
     * @param appliesToApprovalOnly if true, then will fetch the logins allowed to approve record
     * @return if forceLoginidUse is true for the approval group, will return list of logins that are related to the approval group
     * the list is created by doing union of two source
     * 1. If module defined, then login id will fetched from Approval group to module specific login id relation
     * 2. If the approval group is related to security groups, then all the logins related to those security groups will be fetched
     * The result is the combination of both source 1 and source 2
     */
    public ApprovalGroupResponseDTO checkApprForceLoginId(ApprovalGroupRequestDTO req, boolean appliesToApprovalOnly) {
        ApprovalGroupResponseDTO response = new ApprovalGroupResponseDTO();
        List<GApprGroupsToLoginRel> respList = new ArrayList<>();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        if (!isNullorEmpty(req.getApprovalGroup()) && TipUtils.isApprovalGroup(req.getApprovalGroup())) {
            GApprGroups gApprGroupsRecord = gApprovalGroupsDAO.getGApprovalGroups(buList, req.getApprovalGroup());
            if (!isNull(gApprGroupsRecord)) {
                if ("T".equals(gApprGroupsRecord.getForceLoginidUse())) {
                    Set<String> loginIdSet = new HashSet<>();

                    if (!isNullorEmpty(req.getModule())) {
                        respList.addAll(getUniqueLoginIdForApprovalGroupUsingOnlyModule(req.getApprovalGroup(),
                                buList, req.getModule(), req.getBusinessUnit(), appliesToApprovalOnly, loginIdSet));
                    }

                    respList.addAll(getUniqueLoginIdForApprovalGroupUsingOnlySecurtityGroup(req.getApprovalGroup(),
                            req.getBusinessUnit(), loginIdSet));

                    if (respList.isEmpty()) {
                        response.setMessage("LOGINS_NOT_CONFIGURED_FOR_APPROVAL_GROUP");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    }
                    response.setLoginIdList(respList);
                }
                response.setApprovalGroup(gApprGroupsRecord.getApprovalGroup());
            }
        }
        return response;
    }

    public ValidatePermissionToDeleteResponseDTO getApprovalGroupsForLoginId (ValidatePermissionToDeleteRequestDTO request ) {
        ValidatePermissionToDeleteResponseDTO response = new ValidatePermissionToDeleteResponseDTO();
        boolean isValid = false;

        Set<String> allowedApprovalGroupsSet =  getApprovalGroupsBySecurityGroup(request.getLoginId(), request.getBusinessUnit());
        if(!isNullorEmpty(request.getValidApprovalGroup())){
            isValid = allowedApprovalGroupsSet.contains(request.getValidApprovalGroup());
        }else if(!isNull(request.getPlanningApprovalRelationList()) && !request.getPlanningApprovalRelationList().isEmpty()){
            Set<String> allowedLoginIdsForApproval;
            for(String responsibleForAppr : request.getPlanningApprovalRelationList()){
                if(!allowedApprovalGroupsSet.contains(responsibleForAppr)){
                    allowedLoginIdsForApproval = (getLoginIdsForNotification(null, request.getModuleName(),
                            EnumTypes.EMAIL_TYPE.APPROVALS, businessUnitService.getBusinessUnitList(request.getBusinessUnit()),
                            responsibleForAppr ));
                    if(allowedLoginIdsForApproval == null || !allowedLoginIdsForApproval.contains(request.getLoginId())){
                        response.getMissingApprovalGroupList().add(responsibleForAppr);
                    }
                }
            }
            isValid = response.getMissingApprovalGroupList().isEmpty();

        }else if(request.getPlanningApprovalRelationList() == null || request.getPlanningApprovalRelationList().isEmpty()){
            isValid = true;
        }
        response.setIsValid(isValid);
        return  response;
    }

    public ApprovalGroupSuppRelResponseDTO addOrDeleteApprGroupSuppRel(ApprGrSuppRelAddDeleteRequestDTO request) throws Exception {
        List<ApprGrSuppRelRecordDTO> apprGrSuppRelRecordList = request.getApprGrSuppRelRecordList();
        List<GApprGrpSuppRel> apprGrSuppRelToDelete = new ArrayList<>();
        List<GApprGrpSuppRel> apprGroupSuppRelToAdd = new ArrayList<>();
        for (ApprGrSuppRelRecordDTO apprGrSuppRelRecord : apprGrSuppRelRecordList) {
            GApprGrpSuppRel gApprGrpSuppRel = new GApprGrpSuppRel();
            if (apprGrSuppRelRecord.getDeleted()) {
                gApprGrpSuppRel = gApprovalGroupsDAO.getGApprGrpSuppRelByPk(apprGrSuppRelRecord.getgApprGrpSuppRelPk());
                if (gApprGrpSuppRel != null) {
                    apprGrSuppRelToDelete.add(gApprGrpSuppRel);
                }
            } else {
                PropertyHelper.copyProperties(apprGrSuppRelRecord, gApprGrpSuppRel, new String[]{"gApprGrpSuppRelPk"});
                gApprGrpSuppRel.setBusinessUnit(userInfo.getBusinessUnit());
                gApprGrpSuppRel.setgApprGrpSuppRelPk(0L);
                gApprGrpSuppRel.setWhoModified(userInfo.getLoginId());
                gApprGrpSuppRel.setDateModified(dateUtils.getCurrentUTCDate());
                apprGroupSuppRelToAdd.add(gApprGrpSuppRel);
            }
        }
        gApprovalGroupsDAO.addOrDeleteApprGrSuppRel(apprGrSuppRelToDelete,true);
        gApprovalGroupsDAO.addOrDeleteApprGrSuppRel(apprGroupSuppRelToAdd,false);
        ApprovalGroupSuppRelResponseDTO response = new ApprovalGroupSuppRelResponseDTO();

        response = getApprGroupSuppAccessGridData(request.getBusinessUnit(),request.getApprovalGroup());
        if(response.getApprovalGroupSupplierAccessList().size() > 0){
            GApprGroups group = null;
            List<String> buList = Arrays.asList(request.getBusinessUnit());
            group = gApprovalGroupsDAO.getGApprovalGroups(buList, request.getApprovalGroup(), null);
            if("T".equals(group.getForceLoginidUse())){
                group.setForceLoginidUse("F");
                gApprovalGroupsDAO.saveGAppGroups(group, false);
            }
        }
        return  response;
    }

    public  ApprovalGroupSuppRelResponseDTO getApprGroupSuppAccessList(ApprovalGroupSuppRelRequestDTO request) {
        return getApprGroupSuppAccessGridData(request.getBusinessUnit(),request.getApprovalGroup());
    }

    public  ApprovalGroupSuppRelResponseDTO getApprGroupSuppAccessAuditList(ApprovalGroupSuppRelRequestDTO request) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        ApprovalGroupSuppRelResponseDTO response = new ApprovalGroupSuppRelResponseDTO();
        List<ApprovalGroupSuppRelDTO> approvalGroupSuppRelDTOList = gApprovalGroupsDAO.getApprGroupSuppAccessAuditList(
                request.getApprovalGroup(),request.getBusinessUnit(),businessUnitList
        );

        response.setApprovalGroupSupplierAccessList(approvalGroupSuppRelDTOList);
        return response;
    }

    public ApprovalGroupSuppRelResponseDTO getApprGroupSuppAccessGridData(String businessUnit,String approvalGroup) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        ApprovalGroupSuppRelResponseDTO response = new ApprovalGroupSuppRelResponseDTO();
        List<ApprovalGroupSuppRelDTO> approvalGroupSuppRelDTOList = gApprovalGroupsDAO.getApprGroupSuppAccessList(
                approvalGroup,businessUnit,businessUnitList
        );

        response.setApprovalGroupSupplierAccessList(approvalGroupSuppRelDTOList);
        return response;
    }

    public List<String> getApprGroupsUsingLoginIdAndBu(String loginId, String businessUnit){
        List<String> approvalGroupList = new ArrayList<>();
        List<String> businessUnitList = new ArrayList();
        if(!isNullorEmpty(loginId) && !isNullorEmpty(businessUnit))
        {
            businessUnitList.add(businessUnit);
            List<GApprGroupsToLoginRel> records = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelByLoginId(loginId, businessUnitList);
            if(records != null && records.size() > 0){
                for(GApprGroupsToLoginRel gRel: records){
                    approvalGroupList.add(gRel.getApprovalGroup());
                }
            }
        }
        return approvalGroupList;

    }

    public void setFirstAndLastNameForApprGroupsToLoginRelation(List<GApprGroupsToLoginRel> gApprGroupsToLoginRelList) {
        if (gApprGroupsToLoginRelList!= null) {
            for (GApprGroupsToLoginRel rel : gApprGroupsToLoginRelList) {
                if (rel.getLoginid()!= null) {
                    AcIds acIds = userDAO.getAcIds(rel.getLoginid());
                    if (acIds!= null) {
                        rel.setFirstName(acIds.getFirstname());
                        rel.setLastName(acIds.getLastname());
                    }
                }
            }
        }
    }
}
