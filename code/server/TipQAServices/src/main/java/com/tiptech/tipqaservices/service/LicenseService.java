// LINT_TAG C0AE531AEF64AB6B27DCA6A45E5CD82132E1D6E8A38D2A60006F4DF2811A1D46
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.LicenseDAO;
import com.tiptech.tipqadatamodel.dao.LoggedInUsersDAO;
import com.tiptech.tipqadatamodel.domain.TipQALicenseInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.LicenseRequestDTO;
import com.tiptech.tipqaservices.dto.LicenseResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Objects;

import static java.util.Objects.isNull;


/**
 *
 * @author mob
 * Communication back to controller after updating Model
 * DAO to return SN, SETUP, in-BU
 * Decrypt SN
 * Check for expiration
 * If expired, check for overdue ( greater than 30 days)
 * Check module(?) License
 * Calculate and updateRelation if delay needed
 * Not a singleton
 */

@Service(value = "LicenseService")
public class LicenseService {
    
    /** TODO!!! temporary hard code the version until it's coming from a manifest or some sort. */
    public static final String TARGET_TIPQA_VERSION = "10.17.1"; //NOPMD
    
    final static Logger logger = LogManager.getLogger(LicenseService.class);    
    
    @Autowired
    private LicenseDAO licenseDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private LoggedInUsersDAO loggedInUsersDAO;

    @Autowired
    private UserInfo userInfo;

    public LicenseResponseDTO verifyLicense(LicenseRequestDTO licenseRequestDTO, String absoluteContextPath, String sessionId) throws Exception {
        LicenseResponseDTO licenseResponseDTO = new LicenseResponseDTO();
        String client = licenseRequestDTO.getClient();
        String moduleId = licenseRequestDTO.getModuleId();
        String moduleIdFrom = licenseRequestDTO.getModuleId();
        String loginId = licenseRequestDTO.getLoginId();
        String businessUnit = licenseRequestDTO.getBusinessUnit();
        String qaVersion = TARGET_TIPQA_VERSION; 
        boolean isLogout = licenseRequestDTO.getIsLogout();
        TipQALicenseInfo licenseInfo = licenseDAO.getLicense();
        Boolean isOverageCountExceeded = false;

        String resp;

        // SQM_SUPPLIERS are licensed differently, so need to be stored in G_AUDIT 
        // uniquely so they don't get counted as active users.
        if (licenseRequestDTO.getIsSupplierRestricted()) {
            moduleId = EnumTypes.APPLICATION_ID.SQM_SUPPLIER.toString(); 
        }
        
        //Don't copy all license detail, send only required info back to client
        this.populateLicenseByModule( licenseResponseDTO, licenseInfo );
        
        //0/2. Verify License Validity, check for matching Version, CompanyId, along w/ Overdue
        // expiration date (past 30 days). Also verify Modbit for pre-7.8 version since there is no encryption
        resp = licenseInfo.verifyLicenseValidity(qaVersion, true, dateUtils.getCurrentUTCDate());
        if (!StringHelper.isNullorEmpty(resp)) {  //Error
            licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            licenseResponseDTO.setMessage(resp);
            return licenseResponseDTO;
        }

        if(!this.checkModuleLicense(moduleIdFrom, licenseInfo)){
            licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            resp = String.format("You don't have license to use TIPQA "+moduleIdFrom);
            licenseResponseDTO.setMessage(resp);
            return licenseResponseDTO;
        }
                  
        //1. The application shall warn user when license has reached the expiration date.
        if (licenseInfo.isExpired(dateUtils.getCurrentUTCDate())) {  //Warning and continue
            licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);  //Warning as INFO
            resp = String.format("Warning: License is expired, Expiration date: %1s", licenseInfo.qaLicense.expiration);
            licenseResponseDTO.setMessage(resp);
            //let it continue with warning
        }

        //UserAlreadyLoggedIn
        licenseInfo.setUserAlreadyLoggedIn(licenseDAO.getUserAlreadyLoggedIn(loginId, client, moduleId));

// rjw 03/09/18 : Change in requirements, this is being removed. Leaving for now so
//  we don't have to generate new license keys for everyone. Remove/reuse when we
//  do the rest of the Web license changes
//
//        // SQM internal license enhancement
//        if (moduleId.equals(EnumTypes.APPLICATION_ID.SQM.toString())) {
//            licenseInfo.qaLicense.modSeats = licenseInfo.qaLicense.sQMInternal;
//        }

        //6. User Count Exceeded
        //   If moduleId = SQM_SUPPLIER, we handle licenses differently. It's 
        //   to total # of unique suppliers assigned to users, not the # of
        //   Supplier restricted users that can log into SQM
        if (!moduleId.equals(EnumTypes.APPLICATION_ID.SQM_SUPPLIER.toString())) { 
            licenseInfo.setUserCount(licenseDAO.getUserCount(moduleIdFrom));
            if ("T".equals(licenseRequestDTO.getDenyOverMaxCnt()) && licenseInfo.isUserCountExceeded(moduleId)) {  //Error
                licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                resp = String.format("User Count Exceeded");
                licenseResponseDTO.setMessage(resp);
                return licenseResponseDTO;
            }
        
            //Get Computer Count for a LoginId
            licenseInfo.setComputerCount(licenseDAO.getComputerCount(loginId, moduleIdFrom));

            if(!licenseInfo.isUserAlreadyLoggedIn() && ("SFE".equals(moduleId) || "TIPQA".equals(moduleId))) {
                //Get overgae count
                if ("SFE".equals(moduleId)) {
                    licenseInfo.setOverageCount(licenseDAO.getOverageCount((int) Math.round(licenseInfo.qaLicense.sfeSeats * 1.2), "S"));  //20% buffer
                } else {
                    licenseInfo.setOverageCount(licenseDAO.getOverageCount((int) Math.round(licenseInfo.qaLicense.modSeats * 1.2), "T"));  //20% buffer
                }

                //8.  The application shall block all users over the licensed user count from entering the system if licensed user count has been exceeded by 20% 3 times in a month (measured in days)
                // 2445695 - Comment out the overage count, as it restricts a user to log into the application.
//                if (licenseInfo.isOverageCountExceeded()) {  //Warning with delay count and continue
//                    licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);  //Warning as ERROR
//                    resp = String.format("License Overage Count Exceeded");
//                    licenseResponseDTO.setMessage(resp);
//                    licenseResponseDTO.setOverageDelayInSeconds(0);
//                    isOverageCountExceeded = true;
//                    //let it continue with warning and delay
//                }

                Long modSeats = "SFE".equals(moduleId) ? licenseInfo.qaLicense.sfeSeats : licenseInfo.qaLicense.modSeats;

                //6.  The application shall display a warning message for every user that exceeds license count, adding a 3 second delay per user over the license count, up to a 10% buffer
                //7.  The application shall add a 1 min delay to the warning message per user exceeding the 10% buffer
                if (Boolean.FALSE.equals(isOverageCountExceeded)) {
                    if ((licenseInfo.getUserCount()+1) > modSeats) {  //Warning with delay count and continue
                        licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);  //Warning as INFO
                        resp = String.format("User Count Exceeded");
                        licenseResponseDTO.setMessage(resp);
                        licenseResponseDTO.setOverageDelayInSeconds(licenseInfo.getOverageDelayInSeconds(modSeats));
                        //let it continue with warning and delay
                    }
                }
            }
        }

        String viewOnlySecurityGroup = getViewOnlySecurityGroupValue();

        //Sync up the G_AUDIT: Insert org Update on login, Delete on logout
        if (shouldSyncAudit(moduleId, sessionId, client, isOverageCountExceeded)) {
            // Currently syncAudit always returns true and we do not prevent login/logout if syncing fails.
            licenseDAO.syncAudit(client, moduleId, moduleIdFrom, loginId, businessUnit, isLogout, sessionId, viewOnlySecurityGroup);
        }
       
        return licenseResponseDTO;
    }

    /**
     * Determines whether audit synchronization should be performed for the current session.
     *
     * Audit synchronization is skipped when:
     * - The module is an interface agent (e.g., IDeltek, IOracle, ISAP, etc.)
     * - The overage count has been exceeded (feature currently disabled as of TFS-2445695)
     * - The client or session ID is null (e.g., system-initiated calls from AC > Global Product Parameters import/export)
     *
     * @param moduleId The module identifier making the request
     * @param sessionId The current session identifier
     * @param client The client machine identifier
     * @param isOverageCountExceeded Flag indicating if license overage has been exceeded (currently always FALSE per TFS-2445695)
     * @return true if audit should be synchronized, false otherwise
     */
    private boolean shouldSyncAudit(String moduleId, String sessionId, String client, Boolean isOverageCountExceeded)
    {
        return (!EnumTypes.MRP_TYPE.getInterfaceKeyIds().contains(moduleId))
                && Boolean.FALSE.equals(isOverageCountExceeded)
                && (!StringHelper.isNullorEmpty(client) && !StringHelper.isNullorEmpty(sessionId));
    }

    public LicenseResponseDTO removeAudit(LicenseRequestDTO licenseRequestDTO, String absoluteContextPath, String sessionId) throws Exception {
        LicenseResponseDTO licenseResponseDTO = new LicenseResponseDTO();
        String client = licenseRequestDTO.getClient();
        String moduleId = licenseRequestDTO.getModuleId();
        String moduleIdFrom = licenseRequestDTO.getModuleId();        
        String loginId = licenseRequestDTO.getLoginId();
        String businessUnit = licenseRequestDTO.getBusinessUnit();
        String qaVersion = TARGET_TIPQA_VERSION;  //licenseRequestDTO.getQaVersion();
        boolean isLogout = licenseRequestDTO.getIsLogout();
        TipQALicenseInfo licenseInfo = licenseDAO.getLicense();

        String resp;

        // SQM_SUPPLIERS are licensed differently, so need to be stored in G_AUDIT 
        // uniquely so they don't get counted as active users.
        if (moduleId == EnumTypes.APPLICATION_ID.TIPQA.toString() && licenseRequestDTO.getIsSupplierRestricted()) {
            moduleId = EnumTypes.APPLICATION_ID.SQM_SUPPLIER.toString(); 
        }
        
        //Before removing GAudit, verify License Validity by checking for matching Version and CompanyId. 
        // Also verify Modbit for pre-7.8 version since there is no encryption
        resp = licenseInfo.verifyLicenseValidity(qaVersion, false, dateUtils.getCurrentUTCDate());
        if (!StringHelper.isNullorEmpty(resp)) {  //Error
            licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            licenseResponseDTO.setMessage(resp);
            return licenseResponseDTO;
        }

        String viewOnlySecurityGroup = getViewOnlySecurityGroupValue();
        //Sync up the G_AUDIT: Delete on logout
        if (!licenseDAO.syncAudit(client, moduleId, moduleIdFrom, loginId, businessUnit, isLogout, sessionId, viewOnlySecurityGroup)) {
            licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            licenseResponseDTO.setMessage(String.format("Error on sync up GAudit"));
            return licenseResponseDTO;
        }

        //Sync Logged In Users
        loggedInUsersDAO.deleteLoggedInUsers(loginId, businessUnit, sessionId);
       
        return licenseResponseDTO;
    }    
    
    private Boolean checkModuleLicense(String moduleId, TipQALicenseInfo licenseInfo){
        Boolean isAccessAllowed = false;
        switch(moduleId){
                case "AC" :
                    if(licenseInfo.hasACLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "AM" :
                    if(licenseInfo.hasAMLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "CA" :
                    if(licenseInfo.hasCALicense()){
                        isAccessAllowed = true;                      
                    }
                    break;
                case "CH" :
                    if(licenseInfo.hasCHLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "DM" :
                    if(licenseInfo.hasDMLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "GT" :
                    if(licenseInfo.hasGTLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "IP" :
                    if(licenseInfo.hasIPLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "MES" :
                    if(licenseInfo.hasMESLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "NC" :
                    if(licenseInfo.hasNCLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "PS" :
                    if(licenseInfo.hasPSLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "RI" :
                    if(licenseInfo.hasRILicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "SFE" :
                    if(licenseInfo.hasSFELicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "TCM" :
                    if(licenseInfo.hasTCMLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "SN" :
                    if(licenseInfo.hasSNLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "SPC" :
                    if(licenseInfo.hasSPCLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "SPR" :
                    if(licenseInfo.hasSPRLicense()){
                        isAccessAllowed = false;
                    }
                    break;
                case "SM" :
                case "SQM" :
                    if(licenseInfo.hasSMLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "TIPQA":
                if (licenseInfo.hasACLicense()
                        && 
                        (licenseInfo.hasAMLicense()
                        || licenseInfo.hasCALicense()
                        || licenseInfo.hasCHLicense()
                        || licenseInfo.hasDMLicense()
                        || licenseInfo.hasGTLicense()
                        || licenseInfo.hasIPLicense()
                        || licenseInfo.hasNCLicense()
                        || licenseInfo.hasRILicense()
                        || licenseInfo.hasSNLicense()
                        || licenseInfo.hasSPCLicense()
                        || licenseInfo.hasTCMLicense()
                        || licenseInfo.hasTMLicense()
                        || licenseInfo.hasAPQLicense()
                        || licenseInfo.hasRSKLicense()
                        || licenseInfo.hasViewOnlyLicense()
                        || licenseInfo.hasCustomerLicense()
                        || licenseInfo.hasSupplierLicense())) {
                    isAccessAllowed = true;
                }
                break;
                case "TI" :
                    if(licenseInfo.hasTILicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "TM" :
                    if(licenseInfo.hasTMLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "APQ" :
                    if(licenseInfo.hasAPQLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "IDeltek" :
                    if(licenseInfo.hasIDeltekLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "IGeneric" :
                    if(licenseInfo.hasIGenericLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "IInfor" :
                    if(licenseInfo.hasIInforLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "IManu" :
                    if(licenseInfo.hasIManuLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "IMSDAX" :
                    if(licenseInfo.hasIMSDAXLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "IOracle" :
                    if(licenseInfo.hasIOracleLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "ISAP" :
                    if(licenseInfo.hasISAPLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "ID365" :
                if(licenseInfo.hasID365License()){
                    isAccessAllowed = true;
                }
                break;
                case "SFS" :
                    if(licenseInfo.hasSfsLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "SFSSeats" :
                    if(licenseInfo.hasSFSSeatsLicense()){
                        isAccessAllowed = true;
                    }
                    break;
                case "SQMSeats" :
                    if(licenseInfo.hasSupplierSeatsLicense()){
                        isAccessAllowed = true;
                    }
                    break;

                case "ViewOnlyLicense" :
                    if(licenseInfo.hasViewOnlyLicense()){
                        isAccessAllowed = true;
                    }
                    break;

            case "ViewOnlySeats" :
                if(licenseInfo.hasViewOnlyLicense()){
                    isAccessAllowed = true;
                }
                break;

            case "CustomerLicense" :
                    if(licenseInfo.hasCustomerLicense()){
                        isAccessAllowed = true;
                    }
                    break;

                case "CustomerSeats" :
                    if(licenseInfo.hasCustomerLicense()){
                        isAccessAllowed = true;
                    }
                break;

                case "SupplierLicense" :
                if(licenseInfo.hasSupplierLicense()){
                    isAccessAllowed = true;
                     }
                      break;

               case "SupplierSeats" :
                 if(licenseInfo.hasSupplierSeatsLicense()){
                    isAccessAllowed = true;
                 }
                break;

                case "RSK" :
                if(licenseInfo.hasRSKLicense()){
                    isAccessAllowed = true;
                }
                    break;

                case "PSR" :
                if(licenseInfo.hasPSRLicense()){
                    isAccessAllowed = true;
                }
                break;
                default :
                    isAccessAllowed = false;
                    break;
            }
        
        return isAccessAllowed;
    }
    
    public LicenseResponseDTO verifyLicenseTest(
            LicenseRequestDTO licenseRequestDTO,
            String absoluteContextPath) throws Exception {
        if (isNull(licenseRequestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(licenseRequestDTO, LicenseRequestDTO.class));
        }
        
        LicenseResponseDTO licenseResponseDTO = new LicenseResponseDTO();
//        String client = licenseRequestDTO.getClient();
//        String moduleId = licenseRequestDTO.getModuleId();
//        String loginId = licenseRequestDTO.getLoginId();
//        String businessUnit = licenseRequestDTO.getBusinessUnit();
//        String qaVersion = TARGET_TIPQA_VERSION;  //licenseRequestDTO.getQaVersion();
//        boolean isLogout = licenseRequestDTO.getIsLogout();

//        TipQALicenseInfo licenseInfo = licenseDAO.getLicense(
//                businessUnit, qaVersion, this.isVersionAbove77(qaVersion), absoluteContextPath);
//
//        StringBuilder sb = new StringBuilder();
        return licenseResponseDTO;
    }

    public Boolean isVersionAbove77(String targetedQaVersion){
        String[] qaVersionArr = targetedQaVersion.split("\\.");
        String qaVersion78 = TipQALicenseInfo.TIPQA_VERSION_78;
        String[] version78Arr = qaVersion78.split("\\.");
        boolean isVersionAbove77 = Boolean.FALSE;
        for(int i=0; i<qaVersionArr.length; i++){
            if(Integer.parseInt(qaVersionArr[i]) < (Integer.parseInt(version78Arr[i]))){
                isVersionAbove77 = Boolean.FALSE;
                break;
            }else {
                isVersionAbove77 = Boolean.TRUE; //7.8.X or higher
            }
        }
        return isVersionAbove77;
    }

    private void populateLicenseByModule(LicenseResponseDTO licenseResponseDTO, TipQALicenseInfo licenseInfo) {
        licenseResponseDTO.setAc(licenseInfo.hasACLicense());
        licenseResponseDTO.setAm(licenseInfo.hasAMLicense());
        licenseResponseDTO.setCa(licenseInfo.hasCALicense());
        licenseResponseDTO.setCh(licenseInfo.hasCHLicense());
        licenseResponseDTO.setDm(licenseInfo.hasDMLicense());
        licenseResponseDTO.setGt(licenseInfo.hasGTLicense());
        licenseResponseDTO.setIp(licenseInfo.hasIPLicense());
        licenseResponseDTO.setNc(licenseInfo.hasNCLicense());
        licenseResponseDTO.setPs(licenseInfo.hasPSLicense());
        licenseResponseDTO.setRi(licenseInfo.hasRILicense());
        licenseResponseDTO.setSfe(licenseInfo.hasSFELicense());
        licenseResponseDTO.setTcm(licenseInfo.hasTCMLicense());
        licenseResponseDTO.setSn(licenseInfo.hasSNLicense());
        licenseResponseDTO.setSpc(licenseInfo.hasSPCLicense());
        licenseResponseDTO.setSpr(licenseInfo.hasSPRLicense());
        licenseResponseDTO.setSm(licenseInfo.hasSMLicense());
        licenseResponseDTO.setTi(licenseInfo.hasTILicense());
        licenseResponseDTO.setTm(licenseInfo.hasTMLicense());
        licenseResponseDTO.setApq(licenseInfo.hasAPQLicense());
        licenseResponseDTO.setMes(licenseInfo.hasMESLicense());
        licenseResponseDTO.setFme(licenseInfo.hasFMELicense());
        licenseResponseDTO.setRsk(licenseInfo.hasRSKLicense());
        licenseResponseDTO.setFleetManagement(licenseInfo.hasFleetManagement());
        licenseResponseDTO.setiDeltek(licenseInfo.hasIDeltekLicense());
        licenseResponseDTO.setiMSDAX(licenseInfo.hasIMSDAXLicense());
        licenseResponseDTO.setiManu(licenseInfo.hasIManuLicense());
        licenseResponseDTO.setiOracle(licenseInfo.hasIOracleLicense());
        licenseResponseDTO.setiSAP(licenseInfo.hasISAPLicense());
        licenseResponseDTO.setiInfor(licenseInfo.hasIInforLicense());
        licenseResponseDTO.setiGeneric(licenseInfo.hasIGenericLicense());
        licenseResponseDTO.setViewonlylicense(licenseInfo.hasViewOnlyLicense());
        licenseResponseDTO.setSupplierlicense(licenseInfo.hasSupplierLicense());
        licenseResponseDTO.setCustomerlicense(licenseInfo.hasCustomerLicense());
        licenseResponseDTO.setLocation(licenseInfo.getQaLicense().location);
        licenseResponseDTO.setModSeats(licenseInfo.getQaLicense().modSeats);
        licenseResponseDTO.setPsSeats(licenseInfo.getQaLicense().psSeats);
        licenseResponseDTO.setSfeSeats(licenseInfo.getQaLicense().sfeSeats);
        licenseResponseDTO.setSiteName(licenseInfo.getQaLicense().siteName);
        licenseResponseDTO.setViewonlyseats(licenseInfo.getQaLicense().viewonlyseats);
        licenseResponseDTO.setSupplierseats(licenseInfo.getQaLicense().supplierseats);
        licenseResponseDTO.setCustomerseats(licenseInfo.getQaLicense().customerseats);
        licenseResponseDTO.setExpiration(licenseInfo.getQaLicense().expiration);
        licenseResponseDTO.setInstanceID(licenseInfo.qaLicense.instanceID);
        licenseResponseDTO.setCm(licenseInfo.hasCMLicense());
        licenseResponseDTO.setiD365(licenseInfo.hasID365License());

    }
    
    private String getViewOnlySecurityGroupValue() {
        String viewOnlySecurityGroup;
        try {
            viewOnlySecurityGroup = isNull(userInfo.getConsolidatedSecurityGroup()) ? "F" : "T".equals(userInfo.getConsolidatedSecurityGroup().getViewOnlySecurityGroup()) ? "T": "F";
        } catch (Exception ex) {
            // When process is being run by the system / background processes.
            viewOnlySecurityGroup = "F";
        }
        return viewOnlySecurityGroup;
    }
}
