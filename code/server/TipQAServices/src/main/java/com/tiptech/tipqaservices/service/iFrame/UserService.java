package com.tiptech.tipqaservices.service.iFrame;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ExportLicenseDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.LicenseDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.dto.MasterBUDTO;
import com.tiptech.tipqadatamodel.dto.MenuAccessDataDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqaservices.dto.LicenseResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.BusinessUnitDTO;
import com.tiptech.tipqaservices.dto.ChangeBURequestDTO;
import com.tiptech.tipqaservices.dto.ChangeBUResponseDTO;
import com.tiptech.tipqaservices.dto.LicenseRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordRequestDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordResponseDTO;
import com.tiptech.tipqaservices.dto.getBUObjectRequestDTO;
import com.tiptech.tipqaservices.dto.setDefaultBURequestDTO;
import com.tiptech.tipqaservices.dto.setDefaultBUResponseDTO;
import com.tiptech.tipqaservices.enums.AccessPrivilege;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.ExportLicense;
import com.tiptech.tipqaservices.service.LicenseService;
import com.tiptech.tipqaservices.service.UserInfo;
import static com.tiptech.tipqaservices.service.LicenseService.TARGET_TIPQA_VERSION;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.lang.reflect.InvocationTargetException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.atomic.AtomicLong;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service(value = "UserServiceIF")
@Scope("singleton")
public class UserService {
    private Map<String, String> businessUnitToParent;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    private UserDAO userDAO;
    
    @Autowired
    private UserInfo userInfo;

    @Autowired
    private LicenseService licenseService;
    
    @Autowired
    private ConnectionStats connectionStats;
	    
    @Autowired
    private ExportLicense exportLicense;
    
    @Autowired
    private ExportLicenseDAO exportLicenseDAO;

    @Autowired
    private BusinessUnitService businessUnitService;
    
    private final AtomicLong loginSession = new AtomicLong(0);
    
    final static Logger logger = LogManager.getLogger(UserService.class);
    
    private long getAndIncrementSession() {
        long l = loginSession.getAndIncrement();
        if (l < 0) {  //long increment will wrap around to MIN_VALUE which is less than 0. 
            l = 0L;
            loginSession.set(l); 
        }
        return l;             
    }
    
    public List<GSkillsToEmp> getGSkillsToEmpList(String loginId, String businessUnit) {
        List<GSkillsToEmp> gSkillsToEmpList = userDAO.getGSkillsToEmpList( loginId,  businessUnit);
        return gSkillsToEmpList;
    }
    
    public UserLoginResponseDTO login(UserLoginRequestDTO userLoginRequestDTO, boolean isPortal, String appAuthentication, String absoluteContextPath) throws Throwable {
        logger.debug("Database Connection Properties: " + connectionStats.getConnectionStats());
        UserLoginResponseDTO userLoginResponseDTO = new UserLoginResponseDTO();
        
        String defaultBU;
        AcIdSupplierRel acIdSupplierRel = null ;//new AcIdSupplierRel();
        String loginId = userLoginRequestDTO.getLoginId();
        final String password = userLoginRequestDTO.getPassword();
        String businessUnitName = userLoginRequestDTO.getBusinessUnit();
        AcIds loginAlias = businessUnitDAO.getLoginAlias(loginId);
        if (loginAlias != null){
            loginId = loginAlias.getLoginid();
        }
        AcIds acIds = businessUnitDAO.getAcIds(loginId);
        if (acIds == null ) {
            userLoginResponseDTO.setLoginId(loginId);
            userLoginResponseDTO.setMessage("Invalid login id or password");
            return userLoginResponseDTO;
        }
        
        if (StringHelper.isNullorEmpty(businessUnitName)) {
            businessUnitName = acIds.getDfltBusinessUnit();                       
        }
        defaultBU = acIds.getDfltBusinessUnit();
        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(loginId, businessUnitName);
        
        if (Objects.isNull(acIdsBum)) {
            userLoginResponseDTO.setLoginId(loginId);
            userLoginResponseDTO.setMessage("User does not have access to business unit, " + businessUnitName + ".");
            return userLoginResponseDTO;
        }

        GSetup gSetup = gSetupDAO.getGSetup();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnitName);
        
        if (isPortal) {
// rjw 2/26/18 - Portal is being removed, no need for this.            
//            acIdSupplierRel = securityDAO.getAcidSupplierRel(loginId, businessUnitName);
//            if (!"A".equals(acIds.getRStatus()) || !validate(loginId, password, acIds)) {
//                userLoginResponseDTO.setLoginId(loginId);
//                userLoginResponseDTO.setMessage("Invalid login id or password");
//                businessUnitDAO.setLoginSuccess(loginId, false);
//                return userLoginResponseDTO;
//            }
//            if ((acIdSupplierRel == null)
//                    || (StringUtils.isEmpty(acIdsBum.getRestrictCustomer()) && StringUtils.isEmpty(acIdSupplierRel.getSupplierNumber()))) {
//                userLoginResponseDTO.setLoginId(loginId);
//                userLoginResponseDTO.setMessage("The login, " + loginId + ", is not associated to a Supplier or Customer.");
//                return userLoginResponseDTO;
//            }
//            if(Objects.isNull(gSetup)){
//                throw new IllegalArgumentException(DebugUtility.objToString(gSetup, GSetup.class));
//            }
//            if (gSetup.getLockLoginCount() > 0L && acIds.getFailedLogins() >= gSetup.getLockLoginCount()) {
//                userLoginResponseDTO.setLoginId(loginId);
//                userLoginResponseDTO.setMessage("'You have attempted to use an invalid password too many times and have been locked out of the system.  Please contact your System Administrator");
//                return userLoginResponseDTO;
//            }
//            businessUnitDAO.setLoginSuccess(loginId, true); // need to update table on successful login
        } else {
            if (!appAuthentication.equals("SFS_AUTHENTICATED")) {    //will be called only when SFS Tip Authentication used
                if(appAuthentication.equals("SFS")){               //will not evaluate password during iframe login
                   if (!validate(loginId, password, acIds)) {
                        System.out.println("Validating password");
                        userLoginResponseDTO.setLoginId(loginId);
                        userLoginResponseDTO.setMessage("Invalid login id or password");
                        businessUnitDAO.setLoginSuccess(loginId, false);
                        return userLoginResponseDTO;
                    }
                    if (gSetup.getLockLoginCount() > 0L && acIds.getFailedLogins() >= gSetup.getLockLoginCount()) {
                        userLoginResponseDTO.setLoginId(loginId);
                        userLoginResponseDTO.setMessage("'You have attempted to use an invalid password too many times and have been locked out of the system.  Please contact your System Administrator");
                        return userLoginResponseDTO;
                    }
                    businessUnitDAO.setLoginSuccess(loginId, true); 
                }   
            }
        }
        
        userLoginResponseDTO.setIsAuthenticated(true);
        userLoginResponseDTO.setLastName(acIds.getLastname());
        userLoginResponseDTO.setFirstName(acIds.getFirstname());
        userLoginResponseDTO.setLastPasswordChangeDate(acIds.getPasswordChgDate());
        
        //Log the successful login, generate a session and pass it to the client.
        long currentSession = getAndIncrementSession();
        userLoginResponseDTO.setLoginSessionID(currentSession);
        String client = userLoginRequestDTO.getRemoteHost();
        logger.info(String.format("Log In: User = %s, Business Unit = %s, Machine = %s, Session = %s.", loginId, businessUnitName, client, currentSession));

        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnitName);
        
        //mob: Added license verification and update GAudit
        LicenseRequestDTO licenseRequestDTO = new LicenseRequestDTO();
        licenseRequestDTO.setClient(client);  //host name/ip from client
        licenseRequestDTO.setLoginId(loginId);
        licenseRequestDTO.setBusinessUnit(businessUnitName); 
         //ToDo: Need to add SFS when we start using one UserService for all
        if(appAuthentication.equals(EnumTypes.APPLICATION_ID.HANDHELD_ASSET.toString())){
            licenseRequestDTO.setModuleId(EnumTypes.APPLICATION_ID.HANDHELD_ASSET.toString());
        }
        else{
            licenseRequestDTO.setModuleId(EnumTypes.APPLICATION_ID.IFRAME.toString()); 
        }
        licenseRequestDTO.setQaVersion(TARGET_TIPQA_VERSION);
        LicenseResponseDTO licenseResponseDTO = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath);
        String resp = licenseResponseDTO.getMessage();
        userLoginResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        if (!StringHelper.isNullorEmpty(resp)) { 
            //Message Type: ERROR OR Warning as INFO
            userLoginResponseDTO.setMessageType(licenseResponseDTO.getMessageType());
            userLoginResponseDTO.setMessage(resp);
            userLoginResponseDTO.setOverageDelayInseconds(licenseResponseDTO.getOverageDelayInSeconds());
            logger.debug("License response message: " + resp);
            return userLoginResponseDTO;
        }

        BusinessUnitDTO businessUnitDTO = new BusinessUnitDTO();
        if (Objects.isNull(gBusinessUnit)) {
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
        userLoginResponseDTO.setSetupObj(gSetup);
        
        List<AcSecurityGroup> securityGroups = securityDAO.getSecurityGroups(loginId, businessUnitName);
        
        userLoginResponseDTO.setConsolidatedSecurityGroup(PropertyHelper.consolidateSecurityProperties(securityGroups, AcSecurityGroup.class));
        
        //Map consolidatedSecurityGroupMap = consolidateSecurityGroups(securityGroups, gBusinessUnit);

        List securityGroupList = new ArrayList();
        for (AcSecurityGroup acSecurityGroup : securityGroups) {
            securityGroupList.add(acSecurityGroup.getSecurityGroup());
        }
        userLoginResponseDTO.setSecurityGroups(securityGroupList);
        
        //This is a list of business units for use with getAllowTypes() & getDenyTypes().
        List businessUnitList = new ArrayList();
        if(gBusinessUnit.getParentBu() != null){
            if (gBusinessUnit.getBusinessUnit().compareTo(gBusinessUnit.getParentBu())==0){
                //If logged in as a master business unit, BU and MBU will be the same, and we need a list of all child business units.
                List<GBusinessUnit> childBusinessUnits = businessUnitDAO.getGBusinessUnitChildren(gBusinessUnit.getParentBu());
                for (GBusinessUnit businessUnit : childBusinessUnits){
                    businessUnitList.add(businessUnit.getBusinessUnit());
                }  
            } else {//Otherwise, we only need the BU and parent BU.
                businessUnitList.add(gBusinessUnit.getBusinessUnit());
                businessUnitList.add(gBusinessUnit.getParentBu());
            }
        } else {
            businessUnitList.add(gBusinessUnit.getBusinessUnit());            
        }
        
//        Map menuAccessMap = securityDAO.getMenuAccess(securityGroupList, businessUnitName);
        MenuAccessDataDTO menuData = securityDAO.getMenuAccess(securityGroupList, businessUnitName);
        Map menuAccessMap = getConsolidatedBestMenuItemAccessMap(menuData);

        //---------------------------------------
        // These are needed for the ReceivingCorrectiveActionService.
        userLoginResponseDTO.setBusinessUnit(gBusinessUnit.getBusinessUnit());
        userLoginResponseDTO.setDefaultBU(defaultBU);
        userLoginResponseDTO.setMasterBusinessUnit(gBusinessUnit.getParentBu() == null ? "" : gBusinessUnit.getParentBu());
        userLoginResponseDTO.setRestrictCustomer(acIdsBum.getRestrictCustomer());
        //Add the projectAccess parameter to the responseDTO
        userLoginResponseDTO.setProjectAccess(acIdsBum.getProjectAccess());
        if(acIdSupplierRel != null) {
            userLoginResponseDTO.setRestrictSupplier(acIdSupplierRel.getSupplierNumber());
            userLoginResponseDTO.setRestrictSupplierSite(acIdSupplierRel.getSiteCode());
        }
        userLoginResponseDTO.setLoginId(loginId);
        
        // Need to be able to check for site code enabled
        userLoginResponseDTO.setActivateSupplierBySiteCode(gBusinessUnit.getActivateSupplierBySiteCode().equals("T"));

        // ---------------------------------------
        // Adding menu security
        //userLoginResponseDTO.setSecurityGroupMap(consolidatedSecurityGroupMap);
        userLoginResponseDTO.setMenuAccessMap(menuAccessMap);

        // ---------------------------------------
        // Adding Available Document Type Map
        Map<String, List<String>> allowDenyMap = getAllowDenyMap(gBusinessUnit.getBusinessUnit(), businessUnitList, securityGroupList);
        userLoginResponseDTO.setAllowDenyMap(allowDenyMap);
        
        //Update the UserInfo object with UserLoginResponseDTO object
        this.updateUserInfoWithUserLoginResponseDTOInfo(userInfo, userLoginResponseDTO);
        if (isPortal) {        
            try {
                BeanUtils.copyProperties(userInfo, userLoginResponseDTO);
            } catch (IllegalAccessException | InvocationTargetException ex) {
                throw new Exception (ex.getMessage());
            }
            
            // Initialize Export License
            exportLicense.setLoginId(loginId);
            exportLicense.setBusinessUnit(gBusinessUnit.getBusinessUnit());
            exportLicense.setMasterBusinessUnit(gBusinessUnit.getParentBu());        
            exportLicense.setActivateExportControl("T".equals(gSetup.getActivateExportControl()));
            List<String> countryCodes = exportLicenseDAO.getLoginCountryCodes(loginId);

            List exportDetails = exportLicenseDAO.getLicenseDetails(businessUnits);
            exportLicense.setLicenseDetails(exportDetails);

            Map<String, Boolean> countryMap = new HashMap();
            for (String code : countryCodes) {
                countryMap.put(code, true);
            }
            exportLicense.setCountryCodeMap(countryMap);

            Boolean propAttach = exportLicenseDAO.getAllowPropAttachments(loginId, businessUnits);
            exportLicense.setAllowProprietary(propAttach);
            Map<String, Boolean> partMap = new HashMap();
            exportLicense.setPartNumberMap(partMap);
        }
                 
        return userLoginResponseDTO;
    }
    
    /**
     * Method that updates the passed UserInfo object reference with the values
     * part of UserLoginReponseDTO. An alternate to BeanUtils.copyProperties due to
     * Obfuscation confusion.
     * 
     * @param userInfo
     * @param userLoginResponseDTO 
     */
    private synchronized void updateUserInfoWithUserLoginResponseDTOInfo(UserInfo userInfo, UserLoginResponseDTO userLoginResponseDTO) {
        userInfo.setActivateSupplierBySiteCode(userLoginResponseDTO.isActivateSupplierBySiteCode());
        userInfo.setIsAuthenticated(userLoginResponseDTO.isIsAuthenticated());
        userInfo.setBusinessUnit(userLoginResponseDTO.getBusinessUnit());
        userInfo.setAllowDenyMap(userLoginResponseDTO.getAllowDenyMap());
        userInfo.setFirstName(userLoginResponseDTO.getFirstName());
        userInfo.setLastName(userLoginResponseDTO.getLastName());
        userInfo.setLoginId(userLoginResponseDTO.getLoginId());
        userInfo.setMasterBusinessUnit(userLoginResponseDTO.getMasterBusinessUnit());
        userInfo.setMenuAccessMap(userLoginResponseDTO.getMenuAccessMap());
        userInfo.setRestrictCustomer(userLoginResponseDTO.getRestrictCustomer());
        userInfo.setRestrictSupplier(userLoginResponseDTO.getRestrictSupplier());
        userInfo.setRestrictSupplierSite(userLoginResponseDTO.getRestrictSupplierSite());
        userInfo.setSecurityGroups(userLoginResponseDTO.getSecurityGroups());
    }
   
    //mob: Added logout to remove GAudit for a loginId
    public UserLoginResponseDTO logout(UserLoginRequestDTO userLoginRequestDTO, String client, String absoluteContextPath, String moduleId) throws Exception {
        if(Objects.isNull(userLoginRequestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(userLoginRequestDTO, UserLoginRequestDTO.class));
        }
        UserLoginResponseDTO userLoginResponseDTO = new UserLoginResponseDTO();
        String loginId = userLoginRequestDTO.getLoginId();
        String businessUnitName = userLoginRequestDTO.getBusinessUnit();
        
        AcIds loginAlias = businessUnitDAO.getLoginAlias(loginId);
        if (loginAlias != null){
            loginId = loginAlias.getLoginid();
        }
        
        AcIds acIds = businessUnitDAO.getAcIds(loginId);
        if (acIds == null ) {
            userLoginResponseDTO.setLoginId(loginId);
            userLoginResponseDTO.setMessage("Invalid login id");  
            return userLoginResponseDTO;
        }        
        
        if (StringHelper.isNullorEmpty(businessUnitName)) {
            businessUnitName = acIds.getDfltBusinessUnit();
        }
        
        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(loginId, businessUnitName);
        
        if (Objects.isNull(acIdsBum)) {
            userLoginResponseDTO.setLoginId(loginId);
            userLoginResponseDTO.setMessage("User does not have access to business unit, " + businessUnitName + ".");
            return userLoginResponseDTO;
        }

        userLoginResponseDTO.setIsAuthenticated(true);
        userLoginResponseDTO.setLastName(acIds.getLastname());
        userLoginResponseDTO.setFirstName(acIds.getFirstname());

        //Log the logout including the session id. 
        logger.info(String.format("Log Out: User = %s, Business Unit = %s, Machine = %s, Session = %s.", loginId, businessUnitName, client, userLoginRequestDTO.getLoginSessionID()));       

        //mob: Added license verification and update GAudit
        LicenseRequestDTO licenseRequestDTO = new LicenseRequestDTO();
        licenseRequestDTO.setClient(client);
        licenseRequestDTO.setLoginId(loginId);
        licenseRequestDTO.setBusinessUnit(businessUnitName);
        //ToDo: Need to find a way to set moduleId without hardcoding or without passing moduleId from parent method
        licenseRequestDTO.setModuleId(EnumTypes.APPLICATION_ID.IFRAME.toString());  
        licenseRequestDTO.setIsLogout(true);

        licenseRequestDTO.setQaVersion(TARGET_TIPQA_VERSION);
        LicenseResponseDTO licenseResponseDTO = licenseService.removeAudit(licenseRequestDTO, absoluteContextPath);
        String resp = licenseResponseDTO.getMessage();

        userLoginResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        
        if (!StringHelper.isNullorEmpty(resp)) { 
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
        if (businessUnitToParent == null) {
            businessUnitToParent = new HashMap();
        }
        
        if (businessUnitToParent.containsKey(aBusinessUnit)) {
            return businessUnitToParent.get(aBusinessUnit);
        } else {
            GBusinessUnit record = businessUnitDAO.getGBusinessUnit(aBusinessUnit);

            if (record != null) {
                businessUnitToParent.put(aBusinessUnit, record.getParentBu());
                return record.getParentBu();
            } else {
                return "";
            }
        }
    }
    
    /* POSSIBLE REMOVAL
     * Only use of this method is commented out
    // The default menu item access is false ("F").
    // If any of the user's security groups allow the user access to an item then we flag that item as true ("T").
    private Map consolidateSecurityGroups(List<AcSecurityGroup> securityGroups, GBusinessUnit gBusinessUnit) {
        if(isNull(securityGroups)){
            throw new IllegalArgumentException(objToString(securityGroups, List.class));
        }
        Map consolidatedSecurityGroupMap = new HashMap(securityGroups.size());
        List<AcSecurityGroup> consolidatedSecurityGroupList = new ArrayList(securityGroups.size());
        for (AcSecurityGroup acSecurityGroup : securityGroups) {
            if (!consolidatedSecurityGroupMap.containsKey(acSecurityGroup.getAcSecurityGroupPk())) {
                AcSecurityGroup consolidatedSecurityGroup = new AcSecurityGroup(acSecurityGroup.getAcSecurityGroupPk(), acSecurityGroup.getSecurityGroup(), acSecurityGroup.getBusinessUnit(), "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", acSecurityGroup.getRStatus(), "F", "F", "F", "F", "F", "F", "F", "F", "F");
                consolidatedSecurityGroupMap.put(acSecurityGroup.getAcSecurityGroupPk(), consolidatedSecurityGroup);
            }
            AcSecurityGroup consolidateSecurityGroup = (AcSecurityGroup) consolidatedSecurityGroupMap.get(acSecurityGroup.getAcSecurityGroupPk());
            if ("T".equals(acSecurityGroup.getAllowAmUseCriteriaStatus())) {
                consolidateSecurityGroup.setAllowAmUseCriteriaStatus("T");
            }
            if ("T".equals(acSecurityGroup.getAllowCombAccessToTooltypes())) {
                consolidateSecurityGroup.setAllowCombAccessToTooltypes("T");
            }
            if ("T".equals(acSecurityGroup.getAllowDashboardConfig())) {
                consolidateSecurityGroup.setAllowDashboardConfig("T");
            }
            if ("T".equals(acSecurityGroup.getAllowDenyAmType())) {
                consolidateSecurityGroup.setAllowDenyAmType("T");
            }
            if ("T".equals(acSecurityGroup.getAllowDenyCaType())) {
                consolidateSecurityGroup.setAllowDenyCaType("T");
            }
            if ("T".equals(acSecurityGroup.getAllowDenyChType())) {
                consolidateSecurityGroup.setAllowDenyChType("T");
            }
            if ("T".equals(acSecurityGroup.getAllowDenyDmType())) {
                consolidateSecurityGroup.setAllowDenyDmType("T");
            }
            if ("T".equals(acSecurityGroup.getAllowDenyNcType())) {
                consolidateSecurityGroup.setAllowDenyNcType("T");
            }
            if ("T".equals(acSecurityGroup.getAllowDenySprType())) {
                consolidateSecurityGroup.setAllowDenySprType("T");
            }
            if ("T".equals(acSecurityGroup.getAllowEnterpriseIdChange())) {
                consolidateSecurityGroup.setAllowEnterpriseIdChange("T");
            }
            if ("T".equals(acSecurityGroup.getAllowGtUseCriteriaStatus())) {
                consolidateSecurityGroup.setAllowGtUseCriteriaStatus("T");
            }
            if ("T".equals(acSecurityGroup.getAllowIpUseCriteriaStatus())) {
                consolidateSecurityGroup.setAllowIpUseCriteriaStatus("T");
            }
            if ("T".equals(acSecurityGroup.getAllowModifyAltOperation())) {
                consolidateSecurityGroup.setAllowModifyAltOperation("T");
            }
            if ("T".equals(acSecurityGroup.getAllowPartHoldRelease())) {
                consolidateSecurityGroup.setAllowPartHoldRelease("T");
            }
            if ("T".equals(acSecurityGroup.getAllowProprietaryAttachments())) {
                consolidateSecurityGroup.setAllowProprietaryAttachments("T");
            }
            if ("T".equals(acSecurityGroup.getAllowQueryLbuCodeMaint())) {
                consolidateSecurityGroup.setAllowQueryLbuCodeMaint("T");
            }
            if ("T".equals(acSecurityGroup.getAllowRiUseCriteriaStatus())) {
                consolidateSecurityGroup.setAllowRiUseCriteriaStatus("T");
            }
            if ("T".equals(acSecurityGroup.getAllowToReprintSerialnum())) {
                consolidateSecurityGroup.setAllowToReprintSerialnum("T");
            }
            if ("T".equals(acSecurityGroup.getAllowWoCloseVerification())) {
                consolidateSecurityGroup.setAllowWoCloseVerification("T");
            }
            if ("T".equals(acSecurityGroup.getEnablePartControl())) {
                consolidateSecurityGroup.setEnablePartControl("T");
            }
            if ("T".equals(acSecurityGroup.getItarAllowFindPartForm())) {
                consolidateSecurityGroup.setItarAllowFindPartForm("T");
            }
            if ("T".equals(acSecurityGroup.getItarAllowFindProcessForm())) {
                consolidateSecurityGroup.setItarAllowFindProcessForm("T");
            }
            if ("T".equals(acSecurityGroup.getLimitUserToCurrOp())) {
                consolidateSecurityGroup.setLimitUserToCurrOp("T");
            }

            if(isNull(gBusinessUnit)){
                throw new IllegalArgumentException(objToString(gBusinessUnit, GBusinessUnit.class));
            }
            if ("T".equals(gBusinessUnit.getActivateArchiveData())) {
                consolidateSecurityGroup.setAllowViewArchive("T");
            }

            consolidatedSecurityGroupMap.replace(acSecurityGroup.getAcSecurityGroupPk(), consolidateSecurityGroup);
        }
        return consolidatedSecurityGroupMap;
    }
    */
    
    public boolean validate(String user, String password, AcIds acIds) {
        if(Objects.isNull(acIds)){
            throw new IllegalArgumentException(DebugUtility.objToString(acIds, AcIds.class));
        }
        boolean isValid = false;

		final String hashedPassword = ((acIds.getPasswordSalt() != null) ? getHash(acIds.getPasswordSalt(), password) : getHash(user, password));
        if (hashedPassword.equals(acIds.getPasswd())) {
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
    
    private Map<String, List<String>> getAllowDenyMap(String businessUnit, List<String> businessUnitList, List<String> securityGroupList){
        List userNCTypesView = securityDAO.getUserNCTypesView(businessUnit, businessUnitList, securityGroupList);
        List userNCTypesCreate = securityDAO.getUserNCTypesCreate(businessUnit, businessUnitList, securityGroupList);
        List userNCTypesEdit = securityDAO.getUserNCTypesEdit(businessUnit, businessUnitList, securityGroupList);
        List userNCTypesClose = securityDAO.getUserNCTypesClose(businessUnit, businessUnitList, securityGroupList);
        List userCATypesView = securityDAO.getUserCATypesView(businessUnit, businessUnitList, securityGroupList);
        List userCATypesCreate = securityDAO.getUserCATypesCreate(businessUnit, businessUnitList, securityGroupList);
        List userCATypesEdit = securityDAO.getUserCATypesEdit(businessUnit, businessUnitList, securityGroupList);
        List userCATypesClose = securityDAO.getUserCATypesClose(businessUnit, businessUnitList, securityGroupList);
        List userDMTypesView = securityDAO.getUserDMTypesView(businessUnit, businessUnitList, securityGroupList);
        List userDMTypesCreate = securityDAO.getUserDMTypesCreate(businessUnit, businessUnitList, securityGroupList);
        List userDMTypesEdit = securityDAO.getUserDMTypesEdit(businessUnit, businessUnitList, securityGroupList);

        Map<String, List<String>> allowDenyMap = new HashMap<>();
        allowDenyMap.put("NCTypesView", userNCTypesView);
        allowDenyMap.put("NCTypesCreate", userNCTypesCreate);
        allowDenyMap.put("NCTypesEdit", userNCTypesEdit);
        allowDenyMap.put("NCTypesClose", userNCTypesClose);
        allowDenyMap.put("CATypesView", userCATypesView);
        allowDenyMap.put("CATypesCreate", userCATypesCreate);
        allowDenyMap.put("CATypesEdit", userCATypesEdit);
        allowDenyMap.put("CATypesClose", userCATypesClose);
        allowDenyMap.put("DMTypesView", userDMTypesView);
        allowDenyMap.put("DMTypesCreate", userDMTypesCreate);
        allowDenyMap.put("DMTypesEdit", userDMTypesEdit);
        return allowDenyMap;
    }
    
    public UserChangePasswordResponseDTO changepassword(UserChangePasswordRequestDTO userLoginRequestDTO, boolean isPortal) {
        if (Objects.isNull(userLoginRequestDTO)) {
            throw new IllegalArgumentException(DebugUtility.objToString(userLoginRequestDTO, UserChangePasswordRequestDTO.class));
        }

        UserChangePasswordResponseDTO userChangePasswordResponseDTO = new UserChangePasswordResponseDTO();
        final String loginId = userLoginRequestDTO.getLoginId();
        final String password = userLoginRequestDTO.getPassword();
        final String newpassword = userLoginRequestDTO.getNewpassword();
        final String confirmpassword = userLoginRequestDTO.getConfirmpassword();
        final String newPasswordSalt = userDAO.getPasswordSalt();
        final String hashedPassword = getHash(newPasswordSalt, newpassword);
//        final String hashedPassword = getHash(loginId, newpassword);

        AcIds acIds = businessUnitDAO.getAcIds(loginId);
        
        String strPwErrorMessage = null;
        userChangePasswordResponseDTO.setIsSuccess(false);
        userChangePasswordResponseDTO.setMessage(strPwErrorMessage);
        if(password == null || newpassword == null || confirmpassword == null){
            strPwErrorMessage = "ALL_FIELDS_ARE_REQUIRED";
        }
        else if (!validate(loginId, password, acIds)) {
            strPwErrorMessage = "INVALID_LOGINID_PASSWORD";
        } else if (!(newpassword.equals(confirmpassword))) {
            strPwErrorMessage = "PASSWORD_DOES_NOT_MATCH";
        } else if (newpassword.isEmpty() || password.isEmpty()) {
            strPwErrorMessage = "PASSWORD_EMPTY_ERROR";
        } else if (newpassword.equalsIgnoreCase(password)) {
            strPwErrorMessage = "PASSWORD_SAME_AS_CURRENT_ONE";
        } else {

            GSetup gSetup = gSetupDAO.getGSetup();
            
            if (gSetup.getPasswdMinLength() > 0) {
                if (newpassword.length() < gSetup.getPasswdMinLength()) {
                    strPwErrorMessage = "PASSWORD_LESSTHAN_REQUIRED_LENGTH";
                }
            }
            if (strPwErrorMessage == null && "T".equals(gSetup.getPasswdDiffAlias())) {
                if (password.equalsIgnoreCase(acIds.getLoginidAlias())) {
                    strPwErrorMessage = "PASSWORD_SAME_AS_ALIAS";
                }
            }

            if (strPwErrorMessage == null && gSetup.getPasswdNumToRemember() > 0) {
                final List<Object> oldPwdList = userDAO.getOldPasswords(loginId, gSetup.getPasswdNumToRemember());
                for (Object temp : oldPwdList) {
                    if (temp.equals(hashedPassword)) {
                        strPwErrorMessage = "PASSWORD_ONE_OF_THE_OLD_PASSWORD";
                        break;
                    }
                }
            }
            if (strPwErrorMessage == null && "T".equals(gSetup.getPasswdAllowAlpha())) {

                int counter = 0;
                List<Character> validOp = Arrays.asList('!', '@', '#', '$', '%', '^', '&', '*', '(', ')');
                boolean lowerCase = false;
                boolean upperCase = false;
                boolean digit = false;
                boolean specialChar = false;
                for (char ch : newpassword.toCharArray()) {
                    if (Character.isUpperCase(ch) && upperCase == false) {
                        counter += 1;
                        upperCase = true;
                    } else if (Character.isLowerCase(ch) && lowerCase == false) {
                        counter += 1;
                        lowerCase = true;
                    } else if (Character.isDigit(ch) && digit == false) {
                        counter += 1;
                        digit = true;
                    } else if (validOp.contains(ch) && specialChar == false) {
                        counter += 1;
                        specialChar = true;
                    } else {
                        //do nothing
                    }
                }

                if (counter < 3) {
                    strPwErrorMessage = "PASSWORD_CONSTRAINS_NOT_SATISFIED";
                }
            }
        }
        if (strPwErrorMessage == null) {
                final Boolean result = userDAO.UpdatePassword(loginId, hashedPassword, newPasswordSalt);
                if (result) {
                    userChangePasswordResponseDTO.setIsSuccess(true);
                    userChangePasswordResponseDTO.setMessage("SUCCESS");
                }
            } else {
                userChangePasswordResponseDTO.setMessage(strPwErrorMessage);
            }
        return userChangePasswordResponseDTO;
    }

    public ChangeBUResponseDTO getBU(ChangeBURequestDTO changeBURequestDTO) {
        String loginId = changeBURequestDTO.getLoginId();
        ChangeBUResponseDTO response = new ChangeBUResponseDTO();
        List<MasterBUDTO> buTempList = businessUnitDAO.getBU(loginId);
        response.setMasterBUList(buTempList);
        
        return response;
         //To change body of generated methods, choose Tools | Templates.
    }

    public setDefaultBUResponseDTO setDefaultBU(setDefaultBURequestDTO defaultBURequestDTO) {
        String loginId = defaultBURequestDTO.getLoginId();
        String defaultBU = defaultBURequestDTO.getDefaultBU();
        setDefaultBUResponseDTO response = new setDefaultBUResponseDTO();
        final boolean result = userDAO.setDefaultBU(loginId, defaultBU);
        if(result){
            response.setIsSuccess(true);
            response.setMessage("Success");
        }
        return response;
    }

    public BusinessUnitDTO getBUObj(getBUObjectRequestDTO buObjectRequest) throws SQLException {
       String businessUnit = buObjectRequest.getBusinessUnit();
       GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
       BusinessUnitDTO response = new BusinessUnitDTO();
       PropertyHelper.copyProperties(gBusinessUnit, response);
       response.setReportHeaderImageFromBlob(gBusinessUnit.getReportHeaderImage());   
       return response;
    }

    private Map getConsolidatedBestMenuItemAccessMap(MenuAccessDataDTO menuAccessDataDTO) {
        Map result = new HashMap(200);
        for(MenuItemDTO newMenuItem : menuAccessDataDTO.getMenuItem()) {
            //Same menu item can belongs to many module so use module type and menu item combination for a hashmap key
            String key = newMenuItem.getModuleType() + newMenuItem.getMenuItem() + newMenuItem.getParentMenuId();
            if (result.containsKey(key)) {
                MenuItemDTO currentMenuItem = (MenuItemDTO) result.get(key);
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

}
