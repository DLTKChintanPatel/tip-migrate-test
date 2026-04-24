// LINT_TAG A4013C36AB36A0349A5F1453A91703040ECA3298CA15B554A515825D957125DD
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.aspect.LoggableAccess;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ExportLicenseDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SfeClockDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GAudit;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GSkillLevelOverride;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.dto.AcIdsPwAndSaltDTO;
import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.BusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.GridConfigAccessDTO;
import com.tiptech.tipqadatamodel.dto.MasterBUDTO;
import com.tiptech.tipqadatamodel.dto.MenuAccessDataDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessMapRequestDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessMapResponseDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.dto.SQMDashboardPrefsDTO;
import com.tiptech.tipqadatamodel.dto.SQMDashboardQueryDTO;
import com.tiptech.tipqadatamodel.dto.UserSavedQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.UserSkillLevelAccessInfo;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.APPLICATION_ID;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqadatamodel.util.UserPref;
import com.tiptech.tipqaservices.dto.ChangeBURequestDTO;
import com.tiptech.tipqaservices.dto.ChangeBUResponseDTO;
import com.tiptech.tipqaservices.dto.GtMenuItemAccessRequestDTO;
import com.tiptech.tipqaservices.dto.LicenseRequestDTO;
import com.tiptech.tipqaservices.dto.LicenseResponseDTO;
import com.tiptech.tipqaservices.dto.MenuItemAccessMapRespDTO;
import com.tiptech.tipqaservices.dto.OtherUserChangePasswordRequestDTO;
import com.tiptech.tipqaservices.dto.OtherUserChangePinRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectListRequestDTO;
import com.tiptech.tipqaservices.dto.CreatePinRequestDTO;
import com.tiptech.tipqaservices.dto.VerifyPinRequestDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordRequestDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.dto.UserModuleSkillsRequestDTO;
import com.tiptech.tipqaservices.dto.UserModuleSkillsResponseDTO;
import com.tiptech.tipqaservices.dto.ValidatePasswordRequestDTO;
import com.tiptech.tipqaservices.dto.ValidatePasswordResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateUserSkillsResponseDTO;
import com.tiptech.tipqaservices.dto.getBUObjectRequestDTO;
import com.tiptech.tipqaservices.dto.setDefaultBURequestDTO;
import com.tiptech.tipqaservices.dto.setDefaultBUResponseDTO;
import com.tiptech.tipqaservices.enums.AccessPrivilege;
import com.tiptech.tipqaservices.util.DebugUtility;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.io.File;
import java.io.StringReader;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TimeZone;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

import static com.tiptech.tipqaservices.service.LicenseService.TARGET_TIPQA_VERSION;
import static java.util.Objects.isNull;
import jakarta.servlet.http.HttpSession;
import com.tiptech.tipqadatamodel.util.AESUtil;


@Service(value = "UserService")
@Scope("singleton")
public class UserService {

    private Map<String, String> businessUnitToParent;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private GUserSettingsDAO gUserSettingsDAO;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired
    private LicenseService licenseService;

    @Autowired
    private ConnectionStats connectionStats;

    @Autowired
    private ExportLicense exportLicense;

    @Autowired
    private ExportLicenseDAO exportLicenseDAO;

    @Autowired
    private OperationDAO operationDAO;

    @Autowired
    private SfeClockDAO sfeClockDao;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private TestInspectListService testInspectListService;

    @Autowired
    private ApprovalGroupService approvalGroupService;

    @Autowired
    private GlobalProductSetupService globalProductSetupService;

    @Autowired
    private ShopFloorDAO shopFloorDao;
    
    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private InterfaceService interfaceService;

    @Autowired
    private ShopFloorService shopFloorService;

    @Autowired
    private GVendorSitesDAO gVendorSitesDAO;

    @Autowired
    private HttpSession httpSession;

    @Autowired
    private LoggedInUsersService loggedInUsersService;


    private final AtomicLong loginSession = new AtomicLong(0);

    final static Logger logger = LogManager.getLogger(UserService.class);

    private long getAndIncrementSession() {
        long l = loginSession.getAndIncrement();
        if(l < 0) {  //long increment will wrap around to MIN_VALUE which is less than 0.
            l = 0L;
            loginSession.set(l);
        }
        return l;
    }

    public List<GSkillsToEmp> getGSkillsToEmpList(String loginId, String businessUnit) {
        List<GSkillsToEmp> gSkillsToEmpList = userDAO.getGSkillsToEmpList(loginId, businessUnit);
        return gSkillsToEmpList;
    }

    public UserModuleSkillsResponseDTO getSkillsForModule(UserModuleSkillsRequestDTO req) {
        List<String> temp = userDAO.getSkillsForModule(userInfo.getLoginId(), userInfo.getBusinessUnit(), req.getModule());
        UserModuleSkillsResponseDTO response = new UserModuleSkillsResponseDTO(temp);
        return response;
    }

    @LoggableAccess
    public UserLoginResponseDTO login(UserLoginRequestDTO userLoginRequestDTO, boolean isPortal, APPLICATION_ID applicationId, String absoluteContextPath, String sessionId) throws Throwable {
        logger.debug("Database Connection Properties: " + connectionStats.getConnectionStats());
        UserLoginResponseDTO userLoginResponseDTO = new UserLoginResponseDTO();

        boolean isSupplierRestricted = false;

        String defaultBU;
        AcIdSupplierRel defaultAcIdSupplierRel = null;//new AcIdSupplierRel();
        String loginId = userLoginRequestDTO.getLoginId();
        final String password = userLoginRequestDTO.getPassword();
        String businessUnitName = userLoginRequestDTO.getBusinessUnit();
        AcIds acIds = businessUnitDAO.getLoginAlias(loginId);
        if(acIds != null) {
            httpSession.setAttribute("ssoLogin", acIds.getLoginid());
            loginId = acIds.getLoginid();
        } else {
            acIds = businessUnitDAO.getAcIds(loginId);
            if(acIds == null) {
                httpSession.setAttribute("ssoLogin", loginId);
                userLoginResponseDTO.setLoginId(loginId);
                userLoginResponseDTO.setMessage("Invalid login id or Password or Access");
                logger.debug("Invalid login id or Password");
                return userLoginResponseDTO;
            }
            httpSession.setAttribute("ssoLogin", acIds.getLoginid());
        }

        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        gSetup.setFrcPasswordChg(new Long(90));
        short inactiveDays = 365; 
        gSetup.setPasswdInactiveNumDays(inactiveDays);
        
        //If login is restricted to a single loginid
        if("T".equals(gSetup.getRestrictAccess()) && !loginId.equals(gSetup.getRestrictAccessId())) {
            userLoginResponseDTO.setLoginId(loginId);
            String errorMessage = "Access to the Application is currently restricted. Please contact your Systems Administrator if access is required.";
            userLoginResponseDTO.setMessage(errorMessage); //TODO
            return userLoginResponseDTO;
        }
        
        //Commented incorrect logic to check inactive login id we need to use Last Login Date (instead of last password change date)
//        if(gSetup.getPasswdInactiveNumDays() != null && gSetup.getPasswdInactiveNumDays() > 0) {
//            Date dateNeeded = dateUtils.addDay(acIds.getPasswordChgDate(), gSetup.getPasswdInactiveNumDays());
//            Date today = dateUtils.getCurrentUTCDate();
//            if(dateNeeded.before(today)) {
//                userLoginResponseDTO.setLoginId(loginId);
//                userLoginResponseDTO.setMessage("Expired login id");
//                return userLoginResponseDTO;
//            }
//        }

        String installDir = System.getenv("TIPWEB_INSTALL_DIR");
        File uninstall = new File(installDir + File.separator + "uninstall.exe"); // this condition will be checked on production mode.
        if(uninstall.isFile() && uninstall.exists() && userLoginRequestDTO.getSignOutFromOtherDevice() != null && userLoginRequestDTO.getSignOutFromOtherDevice() == false) {
            GAudit gAudit = loggedInUsersService.getGAuditRecordsByLoginId(userLoginRequestDTO.getLoginId());
            if(!isNull(gAudit) && !gAudit.getSessionName().equals(sessionId)) {
                userLoginResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                userLoginResponseDTO.setLoginId(loginId);
                userLoginResponseDTO.setMessage("You are already Logged in. If you proceed and login again your existing session will be closed and any unsaved changes will be lost. Are you sure you want to continue and login again?");
                return userLoginResponseDTO;
            }
        }

        if(StringHelper.isNullorEmpty(businessUnitName)) {
            businessUnitName = acIds.getDfltBusinessUnit();
        }
        defaultBU = acIds.getDfltBusinessUnit();
        //AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(loginId, businessUnitName);
        AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(loginId, businessUnitName);
        if(isNull(acIdsBum) || "F".equals(acIdsBum.getAllowBuAccess())) {
            userLoginResponseDTO.setLoginId(loginId);
            userLoginResponseDTO.setMessage("Invalid login id or Password or Access");
            logger.debug("User does not have access to business unit : " + businessUnitName);
            return userLoginResponseDTO;
        }
        userLoginResponseDTO.setDeptResp(acIdsBum.getDeptNum());
        userLoginResponseDTO.setSupervisor(acIdsBum.getSupervisor());

        List<AcIdSupplierRel> acIdSupplierRel = securityDAO.getAcidSupplierRel(loginId, businessUnitName);
        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnitName);
        List<AcSecurityGroupDTO> securityGroups = securityDAO.getSecurityGroups(loginId, businessUnitName);
        Set<String> supplierList = new HashSet<>();
        Map<String, Set<String>> siteCodesBySupplierNum = new HashMap<>();

        if (!securityGroups.isEmpty()) {
            for (AcSecurityGroupDTO securityGroup : securityGroups) {
                if (securityGroup.getDenyAppAccess().equals("T")) {
                    userLoginResponseDTO.setMessage("Invalid login id or Password or Access");
                    logger.debug("User does not have access to business unit : " + businessUnitName);
                    return userLoginResponseDTO;
                }
            }
        }

        AcIdSupplierRel alterDefaultAcIdSupplierRel = null;
        if(acIdSupplierRel != null && !acIdSupplierRel.isEmpty()) {
            Set<String> siteCodeSet;
            String supplierNumber;
            isSupplierRestricted = true;

            for(AcIdSupplierRel supplierRel : acIdSupplierRel) {
                supplierNumber = supplierRel.getSupplierNumber();
                supplierList.add(supplierNumber);
                if(supplierRel.getIsDefault().equals("T")) {
                    defaultAcIdSupplierRel = supplierRel;
                }
                if(isNull(alterDefaultAcIdSupplierRel)) {
                    alterDefaultAcIdSupplierRel = supplierRel;
                }
                //Create map even though sitecode is null
                if(siteCodesBySupplierNum.containsKey(supplierNumber)) {
                    siteCodeSet = siteCodesBySupplierNum.get(supplierNumber);
                } else {
                    siteCodeSet = new HashSet<>();
                    siteCodesBySupplierNum.put(supplierNumber, siteCodeSet);
                }
                if(supplierRel.getSiteCode() != null) {
                    siteCodeSet.add(supplierRel.getSiteCode());
                }
            }
        }

        defaultAcIdSupplierRel = isNull(defaultAcIdSupplierRel) ? alterDefaultAcIdSupplierRel : defaultAcIdSupplierRel;
        if (defaultAcIdSupplierRel != null) {
            GVendor gVendor = gVendorDAO.getActiveGVendor(defaultAcIdSupplierRel.getSupplierNumber(), businessUnits);
            GVendorSites gVendorSites = gVendorSitesDAO.getActiveVendorSite(defaultAcIdSupplierRel.getSupplierNumber(), defaultAcIdSupplierRel.getSiteCode(), businessUnits, businessUnitName);
            if (gVendor == null || gVendorSites == null) {
                userLoginResponseDTO.setLoginId(loginId);
                userLoginResponseDTO.setMessage("Invalid login id or Password or Access");
                logger.debug("Invalid login id or Password or Access");
                businessUnitDAO.setLoginSuccess(loginId, false);
                return userLoginResponseDTO;
            }
        }

        if(applicationId.equals(EnumTypes.APPLICATION_ID.SQM)) {
            if(!"A".equals(acIds.getRStatus()) || !validate(loginId, password, acIds)) {
                userLoginResponseDTO.setLoginId(loginId);
                userLoginResponseDTO.setMessage("Invalid login id or Password or Access");
                logger.debug("Invalid login id or Password");
                businessUnitDAO.setLoginSuccess(loginId, false);
                return userLoginResponseDTO;
            }
            //In Supplier Management user would be supplier/internal user
            //TODO given the position within an if with a reverse condition, this will never be executed
            if(!applicationId.equals(EnumTypes.APPLICATION_ID.SQM) && ((defaultAcIdSupplierRel == null)
                    || (StringUtils.isEmpty(acIdsBum.getRestrictCustomer()) && StringUtils.isEmpty(defaultAcIdSupplierRel.getSupplierNumber())))) {
                userLoginResponseDTO.setLoginId(loginId);
                userLoginResponseDTO.setMessage("The login, " + loginId + ", is not associated to a Supplier or Customer.");
                return userLoginResponseDTO;
            }

            if(gSetup.getLockLoginCount() > 0L && acIds.getFailedLogins() >= gSetup.getLockLoginCount()) {
                userLoginResponseDTO.setLoginId(loginId);
                userLoginResponseDTO.setMessage("'You have attempted to use an invalid password too many times and have been locked out of the system.  Please contact your System Administrator");
                return userLoginResponseDTO;
            }
            businessUnitDAO.setLoginSuccess(loginId, true); // need to updateRelation table on successful login
        } else if (userLoginRequestDTO.isSamlUser()) { // need to add saml auth to login otherwise login date never gets updated.
            if(!"A".equals(acIds.getRStatus())) {
                userLoginResponseDTO.setLoginId(loginId);
                userLoginResponseDTO.setMessage("Invalid login id or Password or Access");
                logger.debug("Invalid login id or Password");
                businessUnitDAO.setLoginSuccess(loginId, false);
                return userLoginResponseDTO;
            } else {
                businessUnitDAO.setLoginSuccess(loginId, true);
            }
        }else {
            if(!(applicationId.equals(EnumTypes.APPLICATION_ID.SFE_AUTHENTICATED) || applicationId.equals(EnumTypes.APPLICATION_ID.SQM_AUTHENTICATED)) //will be called only when SFS Tip Authentication used
                    && (applicationId.equals(EnumTypes.APPLICATION_ID.SFE) || applicationId.equals(EnumTypes.APPLICATION_ID.SQM))) {               //will not evaluate password during iframe login
                if(!"A".equals(acIds.getRStatus()) || !validate(loginId, password, acIds)) {
                    System.out.println("Validating password");
                    userLoginResponseDTO.setLoginId(loginId);
                    userLoginResponseDTO.setMessage("Invalid login id or password");
                    logger.debug("Invalid login id or password");
                    businessUnitDAO.setLoginSuccess(loginId, false);
                    return userLoginResponseDTO;
                }
                if(gSetup.getLockLoginCount() > 0L && acIds.getFailedLogins() >= gSetup.getLockLoginCount()) {
                    userLoginResponseDTO.setLoginId(loginId);
                    userLoginResponseDTO.setMessage("'You have attempted to use an invalid password too many times and have been locked out of the system.  Please contact your System Administrator");
                    return userLoginResponseDTO;
                }
                businessUnitDAO.setLoginSuccess(loginId, true);
            }
        }
        userLoginResponseDTO.setSuppliers(supplierList);
        userLoginResponseDTO.setSupplierSiteCodeMap(siteCodesBySupplierNum);
        userLoginResponseDTO.setIsAuthenticated(true);
        userLoginResponseDTO.setLastName(acIds.getLastname());
        userLoginResponseDTO.setFirstName(acIds.getFirstname());
        userLoginResponseDTO.setPersonnelId(acIds.getPersonnelId());
        userLoginResponseDTO.setForcePasswordChange(acIds.getChgPwNextLogin());
        userLoginResponseDTO.setSessionId(sessionId);
        // only check if we don't already have to change pw
        if(!"T".equals(userLoginResponseDTO.getForcePasswordChange())
                && gSetup.getFrcPasswordChg() != null
                && gSetup.getFrcPasswordChg() > 0
                && !applicationId.equals(EnumTypes.APPLICATION_ID.SQM_AUTHENTICATED)
                && !applicationId.equals(EnumTypes.APPLICATION_ID.SFE_AUTHENTICATED)) { //Do not check if user is login through 3rd party
            Date chgDate = acIds.getPasswordChgDate();
            Date today = dateUtils.getCurrentUTCDate();
            Date target = dateUtils.addDay(chgDate, gSetup.getFrcPasswordChg().intValue());
            if(target.before(today)) {
                userLoginResponseDTO.setForcePasswordChange("T");
            }
        }

        // Check if force PIN change is required (CHG_PIN_NEXT_LOGIN='T' or PIN_FRC_CHANGE days exceeded)
        if (!"T".equals(userLoginResponseDTO.getForcePasswordChange())
                && "T".equals(gSetup.getUsePwTimeout())
                && acIds.getPin() != null && !acIds.getPin().isEmpty()) {
            userLoginResponseDTO.setForcePinChange(acIds.getChgPinNextLogin());
            if (!"T".equals(userLoginResponseDTO.getForcePinChange())
                    && gSetup.getPinFrcChange() != null && gSetup.getPinFrcChange() > 0) {
                Date pinChgDate = acIds.getPinChgDate();
                Date today = dateUtils.getCurrentUTCDate();
                Date target = dateUtils.addDay(pinChgDate, gSetup.getPinFrcChange().intValue());
                if (target.before(today)) {
                    userLoginResponseDTO.setForcePinChange("T");
                }
            }
            if ("T".equals(userLoginResponseDTO.getForcePinChange())) {
                if (gSetup.getPinMinLength() != null) {
                    userLoginResponseDTO.setPinMinLength(gSetup.getPinMinLength().intValue());
                }
                userLoginResponseDTO.setEnforcePinComplexity(
                        gSetup.getEnforcePinComplexity() != null ? gSetup.getEnforcePinComplexity().trim() : null);
                if (gSetup.getPinNumToRemember() != null && gSetup.getPinNumToRemember() > 0) {
                    userLoginResponseDTO.setPinNumToRemember(gSetup.getPinNumToRemember().intValue());
                }
            }
        }

        // Check if PIN creation is required (user has no PIN yet)
        if (!"T".equals(userLoginResponseDTO.getForcePasswordChange())
                && !"T".equals(userLoginResponseDTO.getForcePinChange())
                && "T".equals(gSetup.getUsePwTimeout())
                && (acIds.getPin() == null || acIds.getPin().isEmpty())) {
            userLoginResponseDTO.setRequirePinCreation("T");
            if (gSetup.getPinMinLength() != null) {
                userLoginResponseDTO.setPinMinLength(gSetup.getPinMinLength().intValue());
            }
            userLoginResponseDTO.setEnforcePinComplexity(
                    gSetup.getEnforcePinComplexity() != null ? gSetup.getEnforcePinComplexity().trim() : null);
            if (gSetup.getPinNumToRemember() != null && gSetup.getPinNumToRemember() > 0) {
                userLoginResponseDTO.setPinNumToRemember(gSetup.getPinNumToRemember().intValue());
            }
        }

        long currentSession = getAndIncrementSession();
        userLoginResponseDTO.setLoginSessionID(currentSession);
        String client = userLoginRequestDTO.getRemoteHost();
        logger.info(String.format("Log In: User = %s, Business Unit = %s, Machine = %s, Session = %s.", loginId, businessUnitName, client, currentSession));

        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnitName);

        //mob: Added license verification and updateRelation GAudit
        LicenseRequestDTO licenseRequestDTO = new LicenseRequestDTO();
        licenseRequestDTO.setClient(client);  //host name/ip from client
        licenseRequestDTO.setLoginId(loginId);
        licenseRequestDTO.setBusinessUnit(businessUnitName);
        licenseRequestDTO.setDenyOverMaxCnt(gSetup.getDenyOverMaxCnt());

        //For iFrame, pbly we can set to WEB for now
        switch(applicationId) {
            case HANDHELD_ASSET:
                licenseRequestDTO.setModuleId(EnumTypes.APPLICATION_ID.HANDHELD_ASSET.toString());
                break;
            case IFRAME:
                licenseRequestDTO.setModuleId(EnumTypes.APPLICATION_ID.IFRAME.toString());
                break;
            case SFE:
            case SFE_AUTHENTICATED:
                licenseRequestDTO.setModuleId(EnumTypes.APPLICATION_ID.SFE.toString());
                break;
            default:
                licenseRequestDTO.setModuleId(EnumTypes.APPLICATION_ID.TIPQA.toString());
                licenseRequestDTO.setIsSupplierRestricted(isSupplierRestricted);
                break;
        }

        licenseRequestDTO.setQaVersion(TARGET_TIPQA_VERSION);
        LicenseResponseDTO licenseResponseDTO = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);

        String resp = licenseResponseDTO.getMessage();
        userLoginResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        if(!StringHelper.isNullorEmpty(resp)) {
            //Message Type: ERROR OR Warning as INFO
            userLoginResponseDTO.setMessageType(licenseResponseDTO.getMessageType());
            userLoginResponseDTO.setMessage(resp);
            userLoginResponseDTO.setOverageDelayInSeconds(licenseResponseDTO.getOverageDelayInSeconds());
            logger.debug("License response message: " + resp);
//            return userLoginResponseDTO;
        }
        userLoginResponseDTO.setLicenseInfo(licenseResponseDTO);
        BusinessUnitDTO businessUnitDTO = new BusinessUnitDTO();
        if(isNull(gBusinessUnit)) {
            throw new IllegalArgumentException(DebugUtility.objToString(gBusinessUnit, GBusinessUnit.class));
        }
        PropertyHelper.copyProperties(gBusinessUnit, businessUnitDTO);
        // rjw: copyProperties doesn't seem to be copying blob.. not sure why
//        if (isPortal) { //JPC only load for portal at this point.  please don't load this for iFrame. 
        businessUnitDTO.setReportHeaderImageFromBlob(gBusinessUnit.getReportHeaderImage());
//        } else {
//            businessUnitDTO.setReportHeaderImage(null);  //Ensure null for iframe.
//        }

        userLoginResponseDTO.setBusinessUnitObj(businessUnitDTO);

        // rjw: don't pass the serial num back to client, security issue
        gSetup.setSerialNum("");
        userLoginResponseDTO.setClientModuleList(globalProductSetupService.modulesToList(gSetup.getClientEnabledModules()));
        userLoginResponseDTO.setSetupObj(gSetup);
        userLoginResponseDTO.setConsolidatedSecurityGroup(PropertyHelper.consolidateSecurityProperties(securityGroups, AcSecurityGroupDTO.class));

        //Map consolidatedSecurityGroupMap = consolidateSecurityGroups(securityGroups, gBusinessUnit);
        List<String> securityGroupList = new ArrayList();
        for(AcSecurityGroupDTO acSecurityGroup : securityGroups) {
            securityGroupList.add(acSecurityGroup.getSecurityGroup());
        }
        userLoginResponseDTO.setSecurityGroups(securityGroupList);

        // get the primary security group
        AcIdSecgrpRel acIdSecgrpRel = securityDAO.getPrimarySecurityGroup(businessUnitName, loginId);
        if(!isNull(acIdSecgrpRel)) {
            userLoginResponseDTO.setPrimarySecurityGroup(acIdSecgrpRel.getSecurityGroup());
        } else {
            userLoginResponseDTO.setPrimarySecurityGroup(null);
        }

        //This is a list of business units for use with getAllowTypes() & getDenyTypes().
        List businessUnitList = new ArrayList();
        if(gBusinessUnit.getParentBu() != null) {
            if(gBusinessUnit.getBusinessUnit().compareTo(gBusinessUnit.getParentBu()) == 0) {
                //If logged in as a master business unit, BU and MBU will be the same, and we need a list of all child business units.
                List<GBusinessUnit> childBusinessUnits = businessUnitDAO.getGBusinessUnitChildren(gBusinessUnit.getParentBu());
                for(GBusinessUnit businessUnit : childBusinessUnits) {
                    businessUnitList.add(businessUnit.getBusinessUnit());
                }
            } else {//Otherwise, we only need the BU and parent BU.
                businessUnitList.add(gBusinessUnit.getBusinessUnit());
                businessUnitList.add(gBusinessUnit.getParentBu());
            }
        } else {
            businessUnitList.add(gBusinessUnit.getBusinessUnit());
        }

        //---------------------------------------
        // These are needed for the ReceivingCorrectiveActionService.
        userLoginResponseDTO.setBusinessUnit(gBusinessUnit.getBusinessUnit());
        userLoginResponseDTO.setDefaultBU(defaultBU);
        userLoginResponseDTO.setMasterBusinessUnit(gBusinessUnit.getParentBu() == null ? "" : gBusinessUnit.getParentBu());
        userLoginResponseDTO.setRestrictCustomer(acIdsBum.getRestrictCustomer());
        //Add the projectAccess parameter to the responseDTO
        userLoginResponseDTO.setProjectAccess(acIdsBum.getProjectAccess());
        userLoginResponseDTO.setShowPartCost(acIdsBum.getShowPartCost());
        if(defaultAcIdSupplierRel != null) {
            userLoginResponseDTO.setIsSupplier(true);
            userLoginResponseDTO.setRestrictSupplier(defaultAcIdSupplierRel.getSupplierNumber());
            userLoginResponseDTO.setRestrictSupplierSite(defaultAcIdSupplierRel.getSiteCode());
            userLoginResponseDTO.setVendorName(gVendorDAO.getGVendor(defaultAcIdSupplierRel.getSupplierNumber(), businessUnits).getVName());
        } else {
            userLoginResponseDTO.setIsSupplier(false);
        }
        userLoginResponseDTO.setLoginId(loginId);
        userLoginResponseDTO.setIsWebAdmin(this.isWebAdmin(acIdsBum));
        userLoginResponseDTO.setDmViewerOnly(this.isDmViewerOnly(acIdsBum));
        userLoginResponseDTO.setCanEnableLanguages(this.canEnableLanguages(loginId));
        // Need to be able to check for site code enabled
        userLoginResponseDTO.setActivateSupplierBySiteCode(gBusinessUnit.getActivateSupplierBySiteCode().equals("T"));

        // set SAML user flag
        userLoginResponseDTO.setSamlUser(userLoginRequestDTO.isSamlUser());

        //Set Skill Level list
        List<GSkillsToEmp> skillToEmpList = getGSkillsToEmpList(userLoginResponseDTO.getLoginId(), userLoginResponseDTO.getBusinessUnit());
        userLoginResponseDTO.setEmpSkillLevel(getListOfSkill(skillToEmpList));

        // ---------------------------------------
        // Adding menu security
        //userLoginResponseDTO.setSecurityGroupMap(consolidatedSecurityGroupMap);
        MenuAccessDataDTO menuData = securityDAO.getMenuAccess(securityGroupList, businessUnitName, null, null);
        Map<String, MenuItemDTO> menuAccessMap = getConsolidatedBestMenuItemAccessMap(menuData);
        userLoginResponseDTO.setMenuAccessMap(menuAccessMap);

        /**
         * The block below is only for DEBUGGING PURPOSES. Iterator
         * menuAccessEntrySetIter = menuAccessMap.entrySet().iterator();
         * while(menuAccessEntrySetIter.hasNext()) {
         * Map.Entry<String, MenuItemDTO> menuAccessEntry =
         * (Map.Entry<String, MenuItemDTO>) menuAccessEntrySetIter.next();
         * MenuItemDTO menuItem = menuAccessEntry.getValue();
         * if(menuItem.getAccessType().equals("N") ||
         * menuItem.getAccessType().equals("V")) { System.out.println("GOT
         * ACCESS TYPE - " + menuAccessEntry.getKey() + " : " +
         * menuItem.getAccessType() + "\n\t"); } }
         */
        // ---------------------------------------
        // Adding Available Document Type Map
        Map<String, List<String>> allowDenyMap = getAllowDenyMap(gBusinessUnit.getBusinessUnit(), businessUnitList, securityGroupList);
        userLoginResponseDTO.setAllowDenyMap(allowDenyMap);

        //Adding approval groups by login id
        Map<String, Set<String>> approvalGroups = approvalGroupService.getAllApprovalGrousByLoginId(loginId, gBusinessUnit.getBusinessUnit());
        userLoginResponseDTO.setApprovalGroups(approvalGroups);

        //set time zone
        String timeZoneId = gBusinessUnit.getgBusinessUnitExt() == null ? TimeZone.getDefault().getID()
                : gBusinessUnit.getgBusinessUnitExt().getTimeZoneId();
        userInfo.getTimeZoneInfo().setTimeZone(timeZoneId);

        //Update the UserInfo object with UserLoginResponseDTO object
        this.updateUserInfoWithUserLoginResponseDTOInfo(userInfo, userLoginResponseDTO);
        userInfo.setApplicationId(APPLICATION_ID.valueOf(licenseRequestDTO.getModuleId()));
        userLoginResponseDTO.setModuleId(licenseRequestDTO.getModuleId());
        // Initialize Export License
        exportLicense.setLoginId(loginId);
        exportLicense.setBusinessUnit(gBusinessUnit.getBusinessUnit());
        exportLicense.setMasterBusinessUnit(gBusinessUnit.getParentBu());
        exportLicense.setActivateExportControl("T".equals(gSetup.getActivateExportControl()));
        List<String> countryCodes = exportLicenseDAO.getLoginCountryCodes(loginId);

        List exportDetails = exportLicenseDAO.getLicenseDetails(businessUnits);
        exportLicense.setLicenseDetails(exportDetails);

        Map<String, Boolean> countryMap = new HashMap();
        for(String code : countryCodes) {
            countryMap.put(code, true);
        }
        exportLicense.setCountryCodeMap(countryMap);

        Boolean propAttach = exportLicenseDAO.getAllowPropAttachments(loginId, businessUnits);
        exportLicense.setAllowProprietary(propAttach);
        Map<String, Boolean> partMap = new HashMap();
        exportLicense.setPartNumberMap(partMap);

        //Update public grid config permission
        List<GridConfigAccessDTO> secGrpToGridConfig = securityDAO.getGridConfigPermission(loginId, gBusinessUnit.getBusinessUnit());
        userLoginResponseDTO.setSecGrpToGridConfig(secGrpToGridConfig);

        List<GUserSettings> allQueries = userDAO.getAllSQMDashboardQueries();
        List<SQMDashboardQueryDTO> response = new ArrayList<>();
        // List<SQMDashboardQuery> allQueriesJSON = new ArrayList<>();
        response = allQueries.stream().map(query -> {
            SQMDashboardQueryDTO res = new SQMDashboardQueryDTO();
            try {
                Clob clob = query.getLData();
                String queryDetails = clob.getSubString(1, (int)clob.length());
                res.setQueryDetails(queryDetails);

                /* ObjectMapper mapper = new ObjectMapper(); SQMDashboardQuery
                 * queryJSON = mapper.readValue(queryDetails,
                 * SQMDashboardQuery.class);
                allQueriesJSON.add(queryJSON); */
                return res;
            } catch (Exception ex) {
            }
            return res;
        }).collect(Collectors.toList());
        // setAllQueriesJSON(allQueriesJSON);

        userLoginResponseDTO.setSQMDashboardQueries(response);

        // get show dashboard pref
        GUserSettings gUserSettings = gUserSettingsDAO.getGUserSettings(loginId, "4", "GLOBAL_SETTING", "USER_PREFERENCES");
        if(gUserSettings != null) {
            Clob lData = gUserSettings.getLData();
            String s = lData.getSubString(1, (int)lData.length());
            StringReader sr = new StringReader(s);
            ObjectMapper objectMapper = new ObjectMapper();
            UserPref userPref = objectMapper.readValue(sr, UserPref.class);
            if(userPref != null) {
                userLoginResponseDTO.setShowDashboard(userPref.showDashboard);
            }
        }
        
        //get message of the day list 
        userLoginResponseDTO.setMotdList(accessControlDAO.getMotdQueryResult(businessUnitName, dateUtils.getCurrentUTCDate()));

        //get Interface Profiles associated with the current BU
        AESUtil aesUtil = new AESUtil();
        List<com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO> interfaceProfilesForCurrentBU = interfaceService.getInterfaceProfiles(null, businessUnitName).getInterfaceProfileToBuDTO();
        if(interfaceProfilesForCurrentBU!= null &&!interfaceProfilesForCurrentBU.isEmpty()) {
            for(com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO interfaceProfile: interfaceProfilesForCurrentBU){
                if(interfaceProfile.getSchemaPassword()!= null && !interfaceProfile.getSchemaPassword().isEmpty() && interfaceProfile.getSchemaName() != null && !interfaceProfile.getSchemaName().isEmpty()) {
                   interfaceProfile.setSchemaName(aesUtil.encrypt("passphrase", interfaceProfile.getSchemaName()));
                   interfaceProfile.setSchemaPassword(aesUtil.encrypt("passphrase",interfaceProfile.getSchemaPassword()));
                }
                if(interfaceProfile.getDbConnUrl() != null && !interfaceProfile.getDbConnUrl().isEmpty() && !interfaceProfile.getDbConnUrl().equalsIgnoreCase("N/A")) {
                    interfaceProfile.setDbConnUrl(aesUtil.encrypt("passphrase", interfaceProfile.getDbConnUrl()));
                }
            }
        }

        userLoginResponseDTO.setInterfaceProfileListForCurrentBU(interfaceProfilesForCurrentBU);

//        exportLicenseService.checkAllRestricted();
        return userLoginResponseDTO;
    }

    /* public void setAllQueriesJSON(List<SQMDashboardQuery> allQueriesJSON) {
     * this.allQueriesJSON = allQueriesJSON;
    } */
    /**
     * public List<SQMDashboardQuery> getAllQueriesJSON() { return
     * this.allQueriesJSON;
    } */
    /**
     * Method that updates the passed UserInfo object reference with the values
     * part of UserLoginReponseDTO. An alternate to BeanUtils.copyProperties due
     * to Obfuscation confusion.
     *
     * @param userInfo
     * @param userLoginResponseDTO
     */
    private synchronized void updateUserInfoWithUserLoginResponseDTOInfo(UserInfo userInfo, UserLoginResponseDTO userLoginResponseDTO) {
        userInfo.setActivateSupplierBySiteCode(userLoginResponseDTO.isActivateSupplierBySiteCode());
        userInfo.setDefaultSiteCode(userLoginResponseDTO.getBusinessUnitObj().getDefaultSiteCode());
        userInfo.setIsAuthenticated(userLoginResponseDTO.isIsAuthenticated());
        userInfo.setBusinessUnit(userLoginResponseDTO.getBusinessUnit());
        userInfo.setAllowDenyMap(userLoginResponseDTO.getAllowDenyMap());
        userInfo.setFirstName(userLoginResponseDTO.getFirstName());
        userInfo.setLastName(userLoginResponseDTO.getLastName());
        userInfo.setLoginId(userLoginResponseDTO.getLoginId());
        userInfo.setMasterBusinessUnit(userLoginResponseDTO.getMasterBusinessUnit());
        userInfo.setMenuAccessMap(userLoginResponseDTO.getMenuAccessMap());
        userInfo.setRestrictCustomer(userLoginResponseDTO.getRestrictCustomer());
        if(userLoginResponseDTO.getIsSupplier() != null) {
            userInfo.setIsSupplierLogin(userLoginResponseDTO.getIsSupplier());
        } else {
            userInfo.setIsSupplierLogin(false);
        }
        userInfo.setRestrictSupplier(userLoginResponseDTO.getRestrictSupplier());
        userInfo.setRestrictSupplierSite(userLoginResponseDTO.getRestrictSupplierSite());
        userInfo.setSecurityGroups(userLoginResponseDTO.getSecurityGroups());
        userInfo.setDeptResp(userLoginResponseDTO.getDeptResp());
        userInfo.setConsolidatedSecurityGroup(userLoginResponseDTO.getConsolidatedSecurityGroup());
        List suppliers = new ArrayList();
        suppliers.addAll(userLoginResponseDTO.getSuppliers());
        userInfo.setSuppliers(suppliers);
        userInfo.setSiteCodesBySupplierNum(userLoginResponseDTO.getSupplierSiteCodeMap());
        userInfo.setReportHeaderImage(userLoginResponseDTO.getBusinessUnitObj().getReportHeaderImage());
        userInfo.setPrimarySecurityGroup(userLoginResponseDTO.getPrimarySecurityGroup());
        userInfo.setSamlUser(userLoginResponseDTO.isSamlUser());
    }

    //mob: Added logout to remove GAudit for a loginId
    public UserLoginResponseDTO logout(UserLoginRequestDTO userLoginRequestDTO, String client, String absoluteContextPath, String applicationId, boolean isRestrictedSupplier, String sessionId) throws Exception {
        if(isNull(userLoginRequestDTO)) {
            throw new IllegalArgumentException(DebugUtility.objToString(userLoginRequestDTO, UserLoginRequestDTO.class));
        }
        UserLoginResponseDTO userLoginResponseDTO = new UserLoginResponseDTO();
        String loginId = userLoginRequestDTO.getLoginId();
        String businessUnitName = userLoginRequestDTO.getBusinessUnit();

        AcIds loginAlias = businessUnitDAO.getLoginAlias(loginId);
        if(loginAlias != null) {
            loginId = loginAlias.getLoginid();
        }

        AcIds acIds = businessUnitDAO.getAcIds(loginId);
        if(acIds == null) {
            userLoginResponseDTO.setLoginId(loginId);
            userLoginResponseDTO.setMessage("Invalid login id");
            logger.debug("Invalid login id");
            return userLoginResponseDTO;
        }

        if(StringHelper.isNullorEmpty(businessUnitName)) {
            businessUnitName = acIds.getDfltBusinessUnit();
        }

        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(loginId, businessUnitName);

        if(isNull(acIdsBum)) {
            userLoginResponseDTO.setLoginId(loginId);
            userLoginResponseDTO.setMessage("Invalid login id or Password or Access");
            logger.debug("User does not have access to business unit : " + businessUnitName);
            return userLoginResponseDTO;
        }

        userLoginResponseDTO.setIsAuthenticated(true);
        userLoginResponseDTO.setLastName(acIds.getLastname());
        userLoginResponseDTO.setFirstName(acIds.getFirstname());

        //Log the logout including the session id. 
        logger.info(String.format("Log Out: User = %s, Business Unit = %s, Machine = %s, Session = %s.", loginId, businessUnitName, client, userLoginRequestDTO.getLoginSessionID()));

        //mob: Added license verification and updateRelation GAudit
        LicenseRequestDTO licenseRequestDTO = new LicenseRequestDTO();
        licenseRequestDTO.setClient(client);
        licenseRequestDTO.setLoginId(loginId);
        licenseRequestDTO.setBusinessUnit(businessUnitName);
        licenseRequestDTO.setIsSupplierRestricted(isRestrictedSupplier);
        try {
            //Try to override application id from UserInfo
            if(!isNull(userInfo) && userInfo.getApplicationId() != null) {
                applicationId = userInfo.getApplicationId().toString();
                licenseRequestDTO.setIsSupplierRestricted(userInfo.isSupplierLogin());
            }
        } catch (Exception e) {
            //Don't overrider module id if userInfo is not available
            //This is possible when logout is called from sessionEndedListner
            logger.info(e.getMessage());
        }
        licenseRequestDTO.setModuleId(applicationId);
        licenseRequestDTO.setIsLogout(true);

        licenseRequestDTO.setQaVersion(TARGET_TIPQA_VERSION);
        LicenseResponseDTO licenseResponseDTO = licenseService.removeAudit(licenseRequestDTO, absoluteContextPath, sessionId);
        String resp = licenseResponseDTO.getMessage();

        userLoginResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);

        if(!StringHelper.isNullorEmpty(resp)) {
            //Message Type: ERROR OR Warning as INFO
            userLoginResponseDTO.setMessageType(licenseResponseDTO.getMessageType());
            userLoginResponseDTO.setMessage(resp);
            logger.debug("Logout response message: " + resp);
            return userLoginResponseDTO;
        }

        return userLoginResponseDTO;
    }

    //lgh 12/13/2015: Lookups the parent business unit using a caching mechanism to avoid DB hits.
    public String getParentBusinessUnit(String aBusinessUnit) {
        if(businessUnitToParent == null) {
            businessUnitToParent = new HashMap();
        }

        if(businessUnitToParent.containsKey(aBusinessUnit)) {
            return businessUnitToParent.get(aBusinessUnit);
        } else {
            GBusinessUnit record = businessUnitDAO.getGBusinessUnit(aBusinessUnit);

            if(record != null) {
                businessUnitToParent.put(aBusinessUnit, record.getParentBu());
                return record.getParentBu();
            } else {
                return "";
            }
        }
    }

//    // The default menu item access is false ("F").
//    // If any of the user's security groups allow the user access to an item then we flag that item as true ("T").
//    private Map consolidateSecurityGroups(List<AcSecurityGroup> securityGroups, GBusinessUnit gBusinessUnit) {
//        Map consolidatedSecurityGroupMap = new HashMap(securityGroups.size());
//        List<AcSecurityGroup> consolidatedSecurityGroupList = new ArrayList(securityGroups.size());
//        for (AcSecurityGroup acSecurityGroup : securityGroups) {
//            if (!consolidatedSecurityGroupMap.containsKey(acSecurityGroup.getAcSecurityGroupPk())) {
//                AcSecurityGroup consolidatedSecurityGroup = new AcSecurityGroup(acSecurityGroup.getAcSecurityGroupPk(), acSecurityGroup.getSecurityGroup(), acSecurityGroup.getBusinessUnit(), "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", acSecurityGroup.getRStatus(), "F", "F", "F", "F", "F", "F", "F", "F", "F");
//                consolidatedSecurityGroupMap.put(acSecurityGroup.getAcSecurityGroupPk(), consolidatedSecurityGroup);
//            }
//            AcSecurityGroup consolidateSecurityGroup = (AcSecurityGroup) consolidatedSecurityGroupMap.get(acSecurityGroup.getAcSecurityGroupPk());
//            if (acSecurityGroup.getAllowAmUseCriteriaStatus().equals("T")) {
//                consolidateSecurityGroup.setAllowAmUseCriteriaStatus("T");
//            }
//            if (acSecurityGroup.getAllowCombAccessToTooltypes().equals("T")) {
//                consolidateSecurityGroup.setAllowCombAccessToTooltypes("T");
//            }
//            if (acSecurityGroup.getAllowDashboardConfig().equals("T")) {
//                consolidateSecurityGroup.setAllowDashboardConfig("T");
//            }
//            if (acSecurityGroup.getAllowDenyAmType().equals("T")) {
//                consolidateSecurityGroup.setAllowDenyAmType("T");
//            }
//            if (acSecurityGroup.getAllowDenyCaType().equals("T")) {
//                consolidateSecurityGroup.setAllowDenyCaType("T");
//            }
//            if (acSecurityGroup.getAllowDenyChType().equals("T")) {
//                consolidateSecurityGroup.setAllowDenyChType("T");
//            }
//            if (acSecurityGroup.getAllowDenyDmType().equals("T")) {
//                consolidateSecurityGroup.setAllowDenyDmType("T");
//            }
//            if (acSecurityGroup.getAllowDenyNcType().equals("T")) {
//                consolidateSecurityGroup.setAllowDenyNcType("T");
//            }
//            if (acSecurityGroup.getAllowDenySprType().equals("T")) {
//                consolidateSecurityGroup.setAllowDenySprType("T");
//            }
//            if (acSecurityGroup.getAllowEnterpriseIdChange().equals("T")) {
//                consolidateSecurityGroup.setAllowEnterpriseIdChange("T");
//            }
//            if (acSecurityGroup.getAllowGtUseCriteriaStatus().equals("T")) {
//                consolidateSecurityGroup.setAllowGtUseCriteriaStatus("T");
//            }
//            if (acSecurityGroup.getAllowIpUseCriteriaStatus().equals("T")) {
//                consolidateSecurityGroup.setAllowIpUseCriteriaStatus("T");
//            }
//            if (acSecurityGroup.getAllowModifyAltOperation().equals("T")) {
//                consolidateSecurityGroup.setAllowModifyAltOperation("T");
//            }
//            if (acSecurityGroup.getAllowPartHoldRelease().equals("T")) {
//                consolidateSecurityGroup.setAllowPartHoldRelease("T");
//            }
//            if (acSecurityGroup.getAllowProprietaryAttachments().equals("T")) {
//                consolidateSecurityGroup.setAllowProprietaryAttachments("T");
//            }
//            if (acSecurityGroup.getAllowQueryLbuCodeMaint().equals("T")) {
//                consolidateSecurityGroup.setAllowQueryLbuCodeMaint("T");
//            }
//            if (acSecurityGroup.getAllowRiUseCriteriaStatus().equals("T")) {
//                consolidateSecurityGroup.setAllowRiUseCriteriaStatus("T");
//            }
//            if (acSecurityGroup.getAllowToReprintSerialnum().equals("T")) {
//                consolidateSecurityGroup.setAllowToReprintSerialnum("T");
//            }
//            if (acSecurityGroup.getAllowWoCloseVerification().equals("T")) {
//                consolidateSecurityGroup.setAllowWoCloseVerification("T");
//            }
//            if (acSecurityGroup.getEnablePartControl().equals("T")) {
//                consolidateSecurityGroup.setEnablePartControl("T");
//            }
//            if (acSecurityGroup.getItarAllowFindPartForm().equals("T")) {
//                consolidateSecurityGroup.setItarAllowFindPartForm("T");
//            }
//            if (acSecurityGroup.getItarAllowFindProcessForm().equals("T")) {
//                consolidateSecurityGroup.setItarAllowFindProcessForm("T");
//            }
//            if (acSecurityGroup.getLimitUserToCurrOp().equals("T")) {
//                consolidateSecurityGroup.setLimitUserToCurrOp("T");
//            }
//
//            if (gBusinessUnit.getActivateArchiveData().equals("T")) {
//                consolidateSecurityGroup.setAllowViewArchive("T");
//            }
//
//            consolidatedSecurityGroupMap.replace(acSecurityGroup.getAcSecurityGroupPk(), consolidateSecurityGroup);
//        }
//        return consolidatedSecurityGroupMap;
//    }
    public boolean validate(String user, String password, AcIds acIds) {
        if(isNull(acIds)) {
            throw new IllegalArgumentException(DebugUtility.objToString(acIds, AcIds.class));
        }
        boolean isValid = false;

        final String hashedPassword = ((acIds.getPasswordSalt() != null) ? getHash(acIds.getPasswordSalt(), password) : getHash(user, password));
        if(hashedPassword.equals(acIds.getPasswd())) {
            isValid = true;
        }
        return isValid;
    }

    private String getHash(String string1, String string2) {

        String hashedPassword = "";
        try {
            String originalString1 = (string1 + string2);
            MessageDigest digest1 = MessageDigest.getInstance("SHA-256");
            byte[] encodedhash1 = digest1.digest(
                    originalString1.getBytes(StandardCharsets.UTF_8));

            hashedPassword = TipUtils.bytesToHex(encodedhash1).toUpperCase();
        } catch (Exception ex) {
            logger.error("Exception occured while validating password.", ex);
        }
        return hashedPassword;
    }

    public Map<String, List<String>> getAllowDenyMap(String businessUnit, List<String> businessUnitList, List<String> securityGroupList) {
        List userNCTypesView = securityDAO.getUserNCTypesView(businessUnit, businessUnitList, securityGroupList);
        List userNCTypesCreate = securityDAO.getUserNCTypesCreate(businessUnit, businessUnitList, securityGroupList);
        List userNCTypesEdit = securityDAO.getUserNCTypesEdit(businessUnit, businessUnitList, securityGroupList);
        List userNCTypesClose = securityDAO.getUserNCTypesClose(businessUnit, businessUnitList, securityGroupList);
        List userCHTypesView = securityDAO.getUserCHTypesView(businessUnit, businessUnitList, securityGroupList);
        List userCHTypesCreate = securityDAO.getUserCHTypesCreate(businessUnit, businessUnitList, securityGroupList);
        List userCHTypesEdit = securityDAO.getUserCHTypesEdit(businessUnit, businessUnitList, securityGroupList);
        List userCHTypesClose = securityDAO.getUserCHTypesClose(businessUnit, businessUnitList, securityGroupList);
        List userCATypesView = securityDAO.getUserCATypesView(businessUnit, businessUnitList, securityGroupList);
        List userCATypesCreate = securityDAO.getUserCATypesCreate(businessUnit, businessUnitList, securityGroupList);
        List userCATypesEdit = securityDAO.getUserCATypesEdit(businessUnit, businessUnitList, securityGroupList);
        List userCATypesClose = securityDAO.getUserCATypesClose(businessUnit, businessUnitList, securityGroupList);
        List userDMTypesView = securityDAO.getUserDMTypesView(businessUnit, businessUnitList, securityGroupList);
        List userDMTypesCreate = securityDAO.getUserDMTypesCreate(businessUnit, businessUnitList, securityGroupList);
        List userDMTypesEdit = securityDAO.getUserDMTypesEdit(businessUnit, businessUnitList, securityGroupList);
        List userAMTypesView = securityDAO.getUserAMTypesView(businessUnit, businessUnitList, securityGroupList);
        List userAMTypesCreate = securityDAO.getUserAMTypesCreate(businessUnit, businessUnitList, securityGroupList);
        List userAMTypesEdit = securityDAO.getUserAMTypesEdit(businessUnit, businessUnitList, securityGroupList);
        List userAPQTypesView = securityDAO.getUserAPQTypesView(businessUnit, businessUnitList, securityGroupList);
        List userAPQTypesCreate = securityDAO.getUserAPQTypesCreate(businessUnit, businessUnitList, securityGroupList);
        List userAPQTypesEdit = securityDAO.getUserAPQTypesEdit(businessUnit, businessUnitList, securityGroupList);
        List userAPQTypesClose = securityDAO.getUserAPQTypesClose(businessUnit, businessUnitList, securityGroupList);
        List userRSKTypesView = securityDAO.getUserRSKTypesView(businessUnit, businessUnitList, securityGroupList);
        List userRSKTypesCreate = securityDAO.getUserRSKTypesCreate(businessUnit, businessUnitList, securityGroupList);
        List userRSKTypesEdit = securityDAO.getUserRSKTypesEdit(businessUnit, businessUnitList, securityGroupList);
        List userRSKTypesClose = securityDAO.getUserRSKTypesClose(businessUnit, businessUnitList, securityGroupList);
        List userFMETypesView = securityDAO.getUserFMETypesView(businessUnit, businessUnitList, securityGroupList);
        List userFMETypesCreate = securityDAO.getUserFMETypesCreate(businessUnit, businessUnitList, securityGroupList);
        List userFMETypesEdit = securityDAO.getUserFMETypesEdit(businessUnit, businessUnitList, securityGroupList);
        List userFMETypesClose = securityDAO.getUserFMETypesClose(businessUnit, businessUnitList, securityGroupList);
        List userCMTypesView = securityDAO.getUserCMTypesView(businessUnit, businessUnitList, securityGroupList);
        List userCMTypesCreate = securityDAO.getUserCMTypesCreate(businessUnit, businessUnitList, securityGroupList);
        List userCMTypesEdit = securityDAO.getUserCMTypesEdit(businessUnit, businessUnitList, securityGroupList);
        List userCMTypesClose = securityDAO.getUserCMTypesClose(businessUnit, businessUnitList, securityGroupList);

        Map<String, List<String>> allowDenyMap = new HashMap<String, List<String>>();
        allowDenyMap.put("NCTypesView", userNCTypesView);
        allowDenyMap.put("NCTypesCreate", userNCTypesCreate);
        allowDenyMap.put("NCTypesEdit", userNCTypesEdit);
        allowDenyMap.put("NCTypesClose", userNCTypesClose);
        allowDenyMap.put("CHTypesView", userCHTypesView);
        allowDenyMap.put("CHTypesCreate", userCHTypesCreate);
        allowDenyMap.put("CHTypesEdit", userCHTypesEdit);
        allowDenyMap.put("CHTypesClose", userCHTypesClose);
        allowDenyMap.put("CATypesView", userCATypesView);
        allowDenyMap.put("CATypesCreate", userCATypesCreate);
        allowDenyMap.put("CATypesEdit", userCATypesEdit);
        allowDenyMap.put("CATypesClose", userCATypesClose);
        allowDenyMap.put("DMTypesView", userDMTypesView);
        allowDenyMap.put("DMTypesCreate", userDMTypesCreate);
        allowDenyMap.put("DMTypesEdit", userDMTypesEdit);
        allowDenyMap.put("AMTypesView", userAMTypesView);
        allowDenyMap.put("AMTypesCreate", userAMTypesCreate);
        allowDenyMap.put("AMTypesEdit", userAMTypesEdit);
        allowDenyMap.put("APQTypesView", userAPQTypesView);
        allowDenyMap.put("APQTypesCreate", userAPQTypesCreate);
        allowDenyMap.put("APQTypesEdit", userAPQTypesEdit);
        allowDenyMap.put("APQTypesClose", userAPQTypesClose);
        allowDenyMap.put("RSKTypesView", userRSKTypesView);
        allowDenyMap.put("RSKTypesCreate", userRSKTypesCreate);
        allowDenyMap.put("RSKTypesEdit", userRSKTypesEdit);
        allowDenyMap.put("RSKTypesClose", userRSKTypesClose);
        allowDenyMap.put("FMETypesView", userFMETypesView);
        allowDenyMap.put("FMETypesCreate", userFMETypesCreate);
        allowDenyMap.put("FMETypesEdit", userFMETypesEdit);
        allowDenyMap.put("FMETypesClose", userFMETypesClose);
        allowDenyMap.put("CMTypesView", userCMTypesView);
        allowDenyMap.put("CMTypesCreate", userCMTypesCreate);
        allowDenyMap.put("CMTypesEdit", userCMTypesEdit);
        allowDenyMap.put("CMTypesClose", userCMTypesClose);
        return allowDenyMap;
    }

    public UserChangePasswordResponseDTO changeOtherUserPassword(OtherUserChangePasswordRequestDTO request) throws SQLException {
        UserChangePasswordResponseDTO userChangePasswordResponseDTO = new UserChangePasswordResponseDTO();
        String strPwErrorMessage = null;
        AcIds acIds = businessUnitDAO.getAcIds(userInfo.getLoginId());
        if(request.getPassword() == null || request.getNewpassword() == null || request.getConfirmpassword() == null) {
            strPwErrorMessage = "ALL_FIELDS_ARE_REQUIRED";
        } else if(!request.getSsoUser() && !validate(userInfo.getLoginId(), request.getPassword(), acIds)) {
            strPwErrorMessage = "INVALID_LOGINID_PASSWORD";
        }

        if(StringHelper.isNullorEmpty(strPwErrorMessage)) {
            UserChangePasswordRequestDTO userChangePasswordRequestDTO = new UserChangePasswordRequestDTO();
            userChangePasswordRequestDTO.setLoginId(request.getLoginIdToChangePassword());
            userChangePasswordRequestDTO.setPassword(request.getNewpassword());
            userChangePasswordRequestDTO.setNewpassword(request.getNewpassword());
            userChangePasswordRequestDTO.setConfirmpassword(request.getConfirmpassword());

            userChangePasswordResponseDTO = changepassword(userChangePasswordRequestDTO, true, true, request.getChgPwNextLogin());
        } else {
            userChangePasswordResponseDTO.setMessage(strPwErrorMessage);
            userChangePasswordResponseDTO.setIsSuccess(false);
        }

        return userChangePasswordResponseDTO;
    }

    public UserChangePasswordResponseDTO checkPinHistory(OtherUserChangePinRequestDTO request) throws SQLException {
        UserChangePasswordResponseDTO response = new UserChangePasswordResponseDTO();
        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        if (gSetup.getPinNumToRemember() != null && gSetup.getPinNumToRemember() > 0) {
            final List<AcIdsPwAndSaltDTO> oldPinList = userDAO.getOldPins(request.getLoginIdToChangePin(), gSetup.getPinNumToRemember());
            for (AcIdsPwAndSaltDTO old : oldPinList) {
                String newPinOldSaltHash = getHash(old.getPasswdSalt(), request.getNewPin());
                if (newPinOldSaltHash.equals(old.getPasswd())) {
                    response.setMessage("PIN_ONE_OF_THE_OLD_PIN");
                    response.setIsSuccess(false);
                    return response;
                }
            }
        }
        response.setMessage("SUCCESS");
        response.setIsSuccess(true);
        return response;
    }

    public UserChangePasswordResponseDTO authenticatePin(OtherUserChangePinRequestDTO request) throws SQLException {
        UserChangePasswordResponseDTO response = new UserChangePasswordResponseDTO();
        AcIds acIds = businessUnitDAO.getAcIds(request.getLoginIdToChangePin());
        if (acIds == null || acIds.getPin() == null || acIds.getPinSalt() == null) {
            response.setMessage("INVALID_LOGINID_OR_PIN_NOT_SET");
            response.setIsSuccess(false);
            return response;
        }
        final String hashedPin = getHash(acIds.getPinSalt(), request.getPassword());
        if (hashedPin.equals(acIds.getPin())) {
            response.setIsSuccess(true);
            response.setMessage("SUCCESS");
        } else {
            response.setMessage("INVALID_PIN");
            response.setIsSuccess(false);
        }
        return response;
    }

    public UserChangePasswordResponseDTO changePin(OtherUserChangePinRequestDTO request) throws SQLException {
        UserChangePasswordResponseDTO response = new UserChangePasswordResponseDTO();
        AcIds acIds = businessUnitDAO.getAcIds(request.getLoginIdToChangePin());
        if (acIds == null || acIds.getPin() == null || acIds.getPinSalt() == null) {
            response.setMessage("INVALID_LOGINID_OR_PIN_NOT_SET");
            response.setIsSuccess(false);
            return response;
        }
        final String hashedOldPin = getHash(acIds.getPinSalt(), request.getPassword());
        if (!hashedOldPin.equals(acIds.getPin())) {
            response.setMessage("INVALID_PIN");
            response.setIsSuccess(false);
            return response;
        }
        final String pinSalt = userDAO.getPasswordSalt();
        final String hashedNewPin = getHash(pinSalt, request.getNewPin());
        final Boolean result = userDAO.UpdatePin(request.getLoginIdToChangePin(), hashedNewPin, pinSalt, request.getLoginIdToChangePin(), request.getChgPinNextLogin());
        if (result) {
            response.setIsSuccess(true);
            response.setMessage("SUCCESS");
        } else {
            response.setMessage("PIN_UPDATE_FAILED");
            response.setIsSuccess(false);
        }
        return response;
    }

    public UserChangePasswordResponseDTO changeOtherUserPin(OtherUserChangePinRequestDTO request) throws SQLException {
        UserChangePasswordResponseDTO response = new UserChangePasswordResponseDTO();
        String errorMessage = null;
        AcIds acIds = businessUnitDAO.getAcIds(userInfo.getLoginId());

        if (request.getPassword() == null || request.getNewPin() == null || request.getConfirmPin() == null) {
            errorMessage = "ALL_FIELDS_ARE_REQUIRED";
        } else if (!validate(userInfo.getLoginId(), request.getPassword(), acIds)) {
            errorMessage = "INVALID_LOGINID_PASSWORD";
        } else if (!request.getNewPin().equals(request.getConfirmPin())) {
            errorMessage = "PIN_DOES_NOT_MATCH";
        }

        if (StringHelper.isNullorEmpty(errorMessage)) {
            final String pinSalt = userDAO.getPasswordSalt();
            final String hashedPin = getHash(pinSalt, request.getNewPin());
            final Boolean result = userDAO.UpdatePin(request.getLoginIdToChangePin(), hashedPin, pinSalt, userInfo.getLoginId(), request.getChgPinNextLogin());
            if (result) {
                response.setIsSuccess(true);
                response.setMessage("SUCCESS");
            } else {
                response.setMessage("PIN_UPDATE_FAILED");
                response.setIsSuccess(false);
            }
        } else {
            response.setMessage(errorMessage);
            response.setIsSuccess(false);
        }

        return response;
    }

    public UserChangePasswordResponseDTO changepassword(UserChangePasswordRequestDTO userLoginRequestDTO, boolean isPortal, boolean changingOtherPassword, String chgPwNextLogin) throws SQLException {
        if(isNull(userLoginRequestDTO)) {
            throw new IllegalArgumentException(DebugUtility.objToString(userLoginRequestDTO, UserChangePasswordRequestDTO.class));
        }

        UserChangePasswordResponseDTO userChangePasswordResponseDTO = new UserChangePasswordResponseDTO();
        final String loginId = changingOtherPassword ? userLoginRequestDTO.getLoginId() : userInfo.getLoginId();
        final String password = userLoginRequestDTO.getPassword();
        final String newpassword = userLoginRequestDTO.getNewpassword();
        final String confirmpassword = userLoginRequestDTO.getConfirmpassword();
        final String newPasswordSalt = userDAO.getPasswordSalt();
        final String hashedPassword = getHash(newPasswordSalt, newpassword);

        AcIds acIds = businessUnitDAO.getAcIds(loginId);

        String strPwErrorMessage = null;
        userChangePasswordResponseDTO.setIsSuccess(false);
        userChangePasswordResponseDTO.setMessage(strPwErrorMessage);
        if(password == null || newpassword == null || confirmpassword == null) {
            strPwErrorMessage = "ALL_FIELDS_ARE_REQUIRED";
        } else if(!changingOtherPassword && !validate(loginId, password, acIds)) {
            strPwErrorMessage = "INVALID_LOGINID_PASSWORD";
        } else if(!(newpassword.equals(confirmpassword))) {
            strPwErrorMessage = "PASSWORD_DOES_NOT_MATCH";
        } else if(newpassword.isEmpty() || password.isEmpty()) {
            strPwErrorMessage = "PASSWORD_EMPTY_ERROR";
        } else if(!changingOtherPassword && newpassword.equalsIgnoreCase(password)) {
            strPwErrorMessage = "PASSWORD_SAME_AS_CURRENT_ONE";
        } else {

            GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);

            if(gSetup.getPasswdMinLength() > 0 && newpassword.length() < gSetup.getPasswdMinLength()) {
                strPwErrorMessage = "PASSWORD_LESSTHAN_REQUIRED_LENGTH";
            }
            if(strPwErrorMessage == null && "T".equals(gSetup.getPasswdDiffAlias()) && newpassword.equalsIgnoreCase(acIds.getLoginidAlias())) {
                //may be here we should use new password
                strPwErrorMessage = "PASSWORD_SAME_AS_ALIAS";
            }
            if(strPwErrorMessage == null && (!StringHelper.isNullorEmpty(acIds.getPasswd()) && (acIds.getChgPwNextLogin() == null || "F".equals(acIds.getChgPwNextLogin()))) && acIds.getPasswordChgDate() != null && gSetup.getPasswdMinAge() != null && gSetup.getPasswdMinAge() > 0 && !changingOtherPassword) {
                Date dateNeeded = dateUtils.addDay(acIds.getPasswordChgDate(), gSetup.getPasswdMinAge());
                try {
                    Date today = dateUtils.getCurrentUTCDate();
                    if (dateNeeded.after(today)) {
                        strPwErrorMessage = "PASSWORD_MINIMUM_TIME";
                    }
                } catch (Exception e) {
                    strPwErrorMessage = "PASSWORD_DATABASE_FAILURE";
                }
            }

            if(strPwErrorMessage == null && gSetup.getPasswdNumToRemember() != null && gSetup.getPasswdNumToRemember() > 0) {
                final List<AcIdsPwAndSaltDTO> oldPwdList = userDAO.getOldPasswords(loginId, gSetup.getPasswdNumToRemember());
                for(AcIdsPwAndSaltDTO old : oldPwdList) {
                    // hash the new password with the old salt, compare to old hashedpw
                    String newPwOldSaltHash = getHash(old.getPasswdSalt(), newpassword);
                    if(newPwOldSaltHash.equals(old.getPasswd())) {
                        strPwErrorMessage = "PASSWORD_ONE_OF_THE_OLD_PASSWORD";
                        break;
                    }
                }
            }
            if(strPwErrorMessage == null && "T".equals(gSetup.getPasswdAllowAlpha())) {

                int counter = 0;
                List<Character> validOp = Arrays.asList('!', '@', '#', '$', '%', '^', '&', '*', '(', ')');
                boolean lowerCase = false;
                boolean upperCase = false;
                boolean digit = false;
                boolean specialChar = false;
                for(char ch : newpassword.toCharArray()) {
                    if(Character.isUpperCase(ch) && upperCase == false) {
                        counter += 1;
                        upperCase = true;
                    } else if(Character.isLowerCase(ch) && lowerCase == false) {
                        counter += 1;
                        lowerCase = true;
                    } else if(Character.isDigit(ch) && digit == false) {
                        counter += 1;
                        digit = true;
                    } else if(validOp.contains(ch) && specialChar == false) {
                        counter += 1;
                        specialChar = true;
                    } else {
                        //do nothing
                    }
                }

                if(counter < 3) {
                    strPwErrorMessage = "PASSWORD_CONSTRAINS_NOT_SATISFIED";
                }
            }
        }

        if(strPwErrorMessage == null) {
            String whoModified = loginId;
            if(changingOtherPassword) {
                whoModified = userInfo.getLoginId();
            }
            final Boolean result = userDAO.UpdatePassword(loginId, hashedPassword, newPasswordSalt, whoModified, chgPwNextLogin);
            if(result) {
                userChangePasswordResponseDTO.setIsSuccess(true);
                userChangePasswordResponseDTO.setMessage("SUCCESS");
            }
        } else {
            userChangePasswordResponseDTO.setMessage(strPwErrorMessage);
        }
        return userChangePasswordResponseDTO;

    }

    public UserChangePasswordResponseDTO createPin(CreatePinRequestDTO request) throws SQLException {
        UserChangePasswordResponseDTO response = new UserChangePasswordResponseDTO();
        final String loginId = userInfo.getLoginId();
        final String pin = request.getPin();
        final String confirmPin = request.getConfirmPin();

        String errorMessage = null;
        if (!pin.equals(confirmPin)) {
            errorMessage = "YOUR_PIN_DOES_NOT_MATCH";
        } else {
            GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
            if (gSetup.getPinMinLength() != null && pin.length() < gSetup.getPinMinLength()) {
                errorMessage = "YOUR_PIN_DOES_NOT_MEET_CRITERIA";
            }
        }

        if (errorMessage == null) {
            final String pinSalt = userDAO.getPasswordSalt();
            final String hashedPin = getHash(pinSalt, pin);
            final Boolean result = userDAO.UpdatePin(loginId, hashedPin, pinSalt, loginId, null);
            if (result) {
                response.setIsSuccess(true);
                response.setMessage("SUCCESS");
            }
        } else {
            response.setMessage(errorMessage);
        }
        return response;
    }

    public UserChangePasswordResponseDTO verifyPin(VerifyPinRequestDTO request) throws SQLException {
        UserChangePasswordResponseDTO response = new UserChangePasswordResponseDTO();
        final String loginId = userInfo.getLoginId();
        AcIds acIds = businessUnitDAO.getAcIds(loginId);

        if (acIds == null || acIds.getPin() == null || acIds.getPin().isEmpty()
                || acIds.getPinSalt() == null || acIds.getPinSalt().isEmpty()) {
            response.setIsSuccess(false);
            response.setMessage("INVALID_PIN");
            return response;
        }

        final String hashedSubmitted = getHash(acIds.getPinSalt(), request.getPin());
        if (hashedSubmitted.equalsIgnoreCase(acIds.getPin())) {
            response.setIsSuccess(true);
            response.setMessage("SUCCESS");
        } else {
            response.setIsSuccess(false);
            response.setMessage("INVALID_PIN");
        }
        return response;
    }

    public ChangeBUResponseDTO getBU(ChangeBURequestDTO changeBURequestDTO) {
        String loginId = changeBURequestDTO.getLoginId();
        ChangeBUResponseDTO response = new ChangeBUResponseDTO();
        List<MasterBUDTO> buTempList = businessUnitDAO.getBU(loginId, true);
        response.setMasterBUList(buTempList);

        return response;
        //To change body of generated methods, choose Tools | Templates.
    }

    public setDefaultBUResponseDTO setDefaultBU(setDefaultBURequestDTO defaultBURequestDTO) {
        String loginId = defaultBURequestDTO.getLoginId();
        String defaultBU = defaultBURequestDTO.getDefaultBU();
        setDefaultBUResponseDTO response = new setDefaultBUResponseDTO();
        final boolean result = userDAO.setDefaultBU(loginId, defaultBU);
        if(result) {
            response.setIsSuccess(true);
            response.setMessage("Success");
        }
        return response;
    }

    public BusinessUnitDTO getBUObj(String businessUnit) throws SQLException {
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        BusinessUnitDTO response = new BusinessUnitDTO();
        PropertyHelper.copyProperties(gBusinessUnit, response);
        response.setReportHeaderImageFromBlob(gBusinessUnit.getReportHeaderImage());
        return response;
    }

    public BusinessUnitDTO getBUObj(getBUObjectRequestDTO buObjectRequest) throws SQLException {
        return getBUObj(buObjectRequest.getBusinessUnit());
    }

    //ToDo: Who is considered as an admin
    private boolean isWebAdmin(AcIdsBum acIdsBum) {
        boolean isWebAdmin = false;
        if(acIdsBum.getWebAdministrator().equals("T")) {
            isWebAdmin = true;
        }
        return isWebAdmin;
    }

    private boolean isDmViewerOnly(AcIdsBum acIdsBum) {
        boolean isViewOnly = false;
        if(acIdsBum != null && ((acIdsBum.getDmViewerOnly()) != null) && "T".equals(acIdsBum.getDmViewerOnly())) {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    //ToDo: Who can enable Languages?  
    private Boolean canEnableLanguages(String loginId) {
        if(loginId == null) {
        }
        return true;
    }

    /**
     * Consolidate all the menu item access levels for all of the security
     * groups. The best access for any given security group is used for the menu
     * item. For example if ufrmAmAudit has view only access "V" in the VIEWONLY
     * security group, but "E" edit access in SUPERUSER, then the Edit "E"
     * access will be granted to the user for the ufrmAmAudit menu item.
     *
     * @param menuAccessDataDTO
     * @return Map
     */
    private Map<String, MenuItemDTO> getConsolidatedBestMenuItemAccessMap(MenuAccessDataDTO menuAccessDataDTO) {
        Map<String, MenuItemDTO> result = new HashMap<>(200);
        for(MenuItemDTO newMenuItem : menuAccessDataDTO.getMenuItem()) {
            //Same menu item can belongs to many module so use module type and menu item combination for a hashmap key
            String key = newMenuItem.getModuleType() + newMenuItem.getMenuItem() + newMenuItem.getParentMenuId();
            if(result.containsKey(key)) {
                MenuItemDTO currentMenuItem = result.get(key);
                AccessPrivilege currentAP = AccessPrivilege.fromString(currentMenuItem.getAccessType());
                AccessPrivilege newAP = AccessPrivilege.fromString(newMenuItem.getAccessType());
                AccessPrivilege bestAP = AccessPrivilege.getBestAccess(currentAP, newAP);
                currentMenuItem.setAccessType(bestAP.toString());
            } else {
                result.put(key, newMenuItem);
            }
        }
        return result;
    }

    public List<SQMDashboardPrefsDTO> getSQMDashboardPrefs(String userType) {
        List<GUserSettings> sqmDashboardPrefs = userDAO.getSQMDashboardPrefs(userType);

        Long versionForInternalUser = 1L;

        List<SQMDashboardPrefsDTO> response = new ArrayList<>();
        response = sqmDashboardPrefs.stream().map(pref -> {
            SQMDashboardPrefsDTO res = new SQMDashboardPrefsDTO();
            try {
                Clob clob = pref.getLData();
                res.setPrefDetails(clob.getSubString(1, (int)clob.length()));
                if(versionForInternalUser.equals(pref.getVersion())) {
                    res.setUserType("INTERNAL");
                } else {
                    res.setUserType("SUPPLIER");
                }
                return res;
            } catch (SQLException ex) {
            }
            return res;
        }).collect(Collectors.toList());
        return response;
    }

    public UserSavedQueryResponseDTO updateSQMDashboardPrefs(String userType, String prefDetails) {
        GUserSettings userSettings = userDAO.updateSQMDashboardPrefs(userType, prefDetails);

        UserSavedQueryResponseDTO response = new UserSavedQueryResponseDTO();
        response.setGUserSettingsPk(userSettings.getGUserSettingsPk());
        return response;
    }

    public ValidateUserSkillsResponseDTO ifUserHasSkills(TestInspectListRequestDTO req) throws Throwable {
        ValidateUserSkillsResponseDTO response = new ValidateUserSkillsResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        boolean hasSkill = true;
        hasSkill = testInspectListService.doesUserHaveSkillLevel(req);
        if(!hasSkill) {
            List<GSkillLevelOverride> skillOverrides = shopFloorDao.getOverriddedSkill(req.getBusinessUnit(), "SN", req.getStepSn(), req.getLoginid());
            hasSkill = !skillOverrides.isEmpty();
            if(!hasSkill) {
                Long planNumber = req.getPlanNumber();
                Long planRevision = req.getPlanRevision();
                if (!isNull(req.getGOperationHistPk())) {
                    GOperation op = operationDAO.getOperationByHist(req.getGOperationHistPk());
                    if (!isNull(op)) {
                        planNumber = op.getPlanNumber();
                        planRevision = op.getPlanRevision();
                    }
                }
                List<UserSkillLevelAccessInfo> userSkillLevelAccessInfoList = userDAO.getRequiredSkillLevelList(
                        req.getOperationCode(), businessUnitList, req.getLoginid(),
                        planNumber, planRevision);
                response.setUserRequiredSkillLevelAccessInfo(userSkillLevelAccessInfoList);
            }
        }


        GOperation operationRecord;
        if (!isNull(req.getGOperationHistPk())) {
            operationRecord = operationDAO.getOperationByHist(req.getGOperationHistPk());
        } else {
            operationRecord = operationDAO.getOperationByRev(businessUnitList, req.getgOperationPk() != null
                    ? req.getgOperationPk().longValue(): 0, req.getOperationCodeRevision());
            if (operationRecord == null) {
                operationRecord = operationDAO.getOperationByRev(req.getOperationCode(), businessUnitList,
                        req.getOperationCodeRevision());
            }
        }
        response.setOperationRecord(operationRecord);
        response.setHasSkills(hasSkill);

        //Decision on disabling Reverse button on shop floor header
        response.setDisableReverseButton(shopFloorService.decideDisableLogicForReverseFunction(req));
        response.setEligibleForPerformingReverse(shopFloorService.isEligibleForPerformingReverseFunction(req));
        return response;
    }

    public MenuItemAccessMapRespDTO getMenuItemAccessForGT(GtMenuItemAccessRequestDTO req) {
        MenuItemAccessMapRespDTO response = new MenuItemAccessMapRespDTO();
        List<String> moduleNames = new ArrayList<>(Arrays.asList("GT"));
        MenuAccessDataDTO menuData = securityDAO.getMenuAccess(userInfo.getSecurityGroups(), req.getBusinessUnit(), moduleNames, req.getGtsnGroup());
        Map gtMenuItemAccessMap = getConsolidatedBestMenuItemAccessMap(menuData);
        response.setMenuItemAccess(gtMenuItemAccessMap);
        return response;
    }

    private List<String> getListOfSkill(List<GSkillsToEmp> gSkillsToEmpList) {
        List<String> skillList = new ArrayList<>();
        if(isNull(gSkillsToEmpList)) {
            for(GSkillsToEmp record : gSkillsToEmpList) {
                skillList.add(record.getSkillLevel());
            }
        }

        return skillList;
    }

    public ValidatePasswordResponseDTO validatePassword(ValidatePasswordRequestDTO request) {
        ValidatePasswordResponseDTO response = new ValidatePasswordResponseDTO();
        AcIds acIds = businessUnitDAO.getAcIds(request.getLoginId());
        response.setIsValid(validate(request.getLoginId(), request.getPassword(), acIds));
        return response;
    }

    public UserLoginResponseDTO loginSuccess(UserLoginRequestDTO userLoginRequestDTO) throws SQLException {
        UserLoginResponseDTO response = new UserLoginResponseDTO();
        businessUnitDAO.setLoginSuccess(userLoginRequestDTO.getLoginId(), true);
        return response;
    }

    public MenuItemAccessMapResponseDTO getMenuItemAccessMap(MenuItemAccessMapRequestDTO request) {
        MenuItemAccessMapResponseDTO response = new MenuItemAccessMapResponseDTO();
        List<AcSecurityGroupDTO> securityGroupList = securityDAO.getSecurityGroups(request.getLoginId(), request.getBusinessUnit());
        if (ListUtils.isListNullOrEmpty(securityGroupList)) {
            return response;
        }
        MenuAccessDataDTO menuData = securityDAO.getMenuAccess(
                securityGroupList.stream().map(secGrp -> secGrp.getSecurityGroup()).collect(Collectors.toList()),
                request.getBusinessUnit(),
                request.getModules(),
                null
        );
        Map menuAccessMap = getConsolidatedBestMenuItemAccessMap(menuData);
        response.setMenuAccessMap(menuAccessMap);
        return response;
    }

    public Map getMenuAccessMapForApi(String loginId, String businessUnit){
        Map menuAccessMap = new HashMap();
        if(!StringHelper.isNullorEmpty(loginId) && !StringHelper.isNullorEmpty(businessUnit)) {
            List<AcSecurityGroupDTO> securityGroups = securityDAO.getSecurityGroups(loginId, businessUnit);

            List<String> securityGroupList = new ArrayList();
            for (AcSecurityGroupDTO acSecurityGroup : securityGroups) {
                securityGroupList.add(acSecurityGroup.getSecurityGroup());
            }
            MenuAccessDataDTO menuData = securityDAO.getMenuAccess(securityGroupList, businessUnit, null, null);
            menuAccessMap = getConsolidatedBestMenuItemAccessMap(menuData);
        }
        return menuAccessMap;
    }
}
