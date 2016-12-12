/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.LicenseDAO;
import com.tiptech.tipqadatamodel.domain.TipQALicenseInfo;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.LicenseResponseDTO;
import com.tiptech.tipqaservices.dto.LicenseRequestDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import javax.crypto.Cipher;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.security.MessageDigest;
import java.util.Base64;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;



/**
 *
 * @author mob
 * Communication back to controller after updating Model
 * DAO to return SN, SETUP, in-BU
 * Decrypt SN
 * Check for expiration
 * If expired, check for overdue ( greater than 30 days)
 * Check module(?) License
 * Calculate and update if delay needed
 * Not a singleton
 */

@Service
public class LicenseService {
    
    /** TODO!!! temporary hard code the version until it's coming from a manifest or some sort. */
    public static final String TARGET_TIPQA_VERSION = "7.9.6"; 
    //public static final String TARGET_TIPQA_VERSION = "7.8.1";
    
    final static Logger logger = LogManager.getLogger(LicenseService.class);    
    
    @Autowired
    private LicenseDAO licenseDAO;

    public LicenseResponseDTO verifyLicense(
            LicenseRequestDTO licenseRequestDTO,
            String absoluteContextPath) throws Exception {
        if (isNull(licenseRequestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(licenseRequestDTO, LicenseRequestDTO.class));
        }
        
        LicenseResponseDTO licenseResponseDTO = new LicenseResponseDTO();
        String client = licenseRequestDTO.getClient();
        String moduleId = licenseRequestDTO.getModuleId();
        String loginId = licenseRequestDTO.getLoginId();
        String businessUnit = licenseRequestDTO.getBusinessUnit();
        String qaVersion = TARGET_TIPQA_VERSION;  //licenseRequestDTO.getQaVersion();
        boolean isLogout = licenseRequestDTO.getIsLogout();

        TipQALicenseInfo licenseInfo = licenseDAO.getLicense(
                businessUnit, qaVersion, absoluteContextPath);

        String resp;
        
        //0/2. Verify License Validity, check for matching Version, CompanyId, along w/ Overdue
        // expiration date (past 30 days). Also verify Modbit for pre-7.8 version since there is no encryption
        resp = licenseInfo.verifyLicenseValidity(qaVersion, true);
        if (!StringHelper.isNullorEmpty(resp)) {  //Error
            licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            licenseResponseDTO.setMessage(resp);
            return licenseResponseDTO;
        }
        
        //1. The application shall warn user when license has reached the expiration date.
        if (licenseInfo.isExpired()) {  //Warning and continue
            licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);  //Warning as INFO
            resp = String.format("Warning: License is expired, Expiration date: %1s", licenseInfo.qaLicense.expiration);
            licenseResponseDTO.setMessage(resp);
            //let it continue with warning
        }

        //UserAlreadyLoggedIn
        licenseInfo.setUserAlreadyLoggedIn(licenseDAO.getUserAlreadyLoggedIn(loginId, client, moduleId));

        //6. User Count Exceeded
        licenseInfo.setUserCount(licenseDAO.getUserCount());
        if (licenseInfo.isUserCountExceeded()) {  //Error
            licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            resp = String.format("User Count Exceeded");
            licenseResponseDTO.setMessage(resp);
            return licenseResponseDTO;
        }

        //Get Computer Count for a LoginId
        licenseInfo.setComputerCount(licenseDAO.getComputerCount(loginId, moduleId));

        //Get overgae count
        licenseInfo.setOverageCount(licenseDAO.getOverageCount((int)Math.round(licenseInfo.qaLicense.modSeats * 1.2)));  //20% buffer
        
        //6.  The application shall display a warning message for every user that exceeds license count, adding a 3 second delay per user over the license count, up to a 10% buffer
        //7.  The application shall add a 1 min delay to the warning message per user exceeding the 10% buffer 
        //8.  The application shall block all users over the licensed user count from entering the system if licensed user count has been exceeded by 20% 3 times in a month (measured in days)
        if (licenseInfo.isOverageCountExceeded()) {  //Warning with delay count and continue
            licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);  //Warning as INFO
            resp = String.format("Overage Count Exceeded");
            licenseResponseDTO.setMessage(resp);
            licenseResponseDTO.setOverageDelayInSeconds(licenseInfo.getOverageDelayInSeconds());
            //let it continue with warning and delay
        }

        //Sync up the G_AUDIT: Insert or Update on login, Delete on logout
        if (!licenseDAO.syncAudit(client, moduleId, loginId, businessUnit, isLogout)) {
            licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            licenseResponseDTO.setMessage(String.format("Error on sync up GAudit"));
            return licenseResponseDTO;
        }
       
        return licenseResponseDTO;
    }    

    public LicenseResponseDTO removeAudit(
            LicenseRequestDTO licenseRequestDTO,
            String absoluteContextPath) throws Exception {
        if (isNull(licenseRequestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(licenseRequestDTO, LicenseRequestDTO.class));
        }
        
        LicenseResponseDTO licenseResponseDTO = new LicenseResponseDTO();
        String client = licenseRequestDTO.getClient();
        String moduleId = licenseRequestDTO.getModuleId();
        String loginId = licenseRequestDTO.getLoginId();
        String businessUnit = licenseRequestDTO.getBusinessUnit();
        String qaVersion = TARGET_TIPQA_VERSION;  //licenseRequestDTO.getQaVersion();
        boolean isLogout = licenseRequestDTO.getIsLogout();

        TipQALicenseInfo licenseInfo = licenseDAO.getLicense(
                businessUnit, qaVersion, absoluteContextPath);

        String resp;
        
        //Before removing GAudit, verify License Validity by checking for matching Version and CompanyId. 
        // Also verify Modbit for pre-7.8 version since there is no encryption
        resp = licenseInfo.verifyLicenseValidity(qaVersion, false);
        if (!StringHelper.isNullorEmpty(resp)) {  //Error
            licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            licenseResponseDTO.setMessage(resp);
            return licenseResponseDTO;
        }
        
        //Sync up the G_AUDIT: Delete on logout
        if (!licenseDAO.syncAudit(client, moduleId, loginId, businessUnit, isLogout)) {
            licenseResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            licenseResponseDTO.setMessage(String.format("Error on sync up GAudit"));
            return licenseResponseDTO;
        }
       
        return licenseResponseDTO;
    }    

    public LicenseResponseDTO verifyLicenseTest(
            LicenseRequestDTO licenseRequestDTO,
            String absoluteContextPath) throws Exception {
        if (isNull(licenseRequestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(licenseRequestDTO, LicenseRequestDTO.class));
        }
        
        LicenseResponseDTO licenseResponseDTO = new LicenseResponseDTO();
        String client = licenseRequestDTO.getClient();
        String moduleId = licenseRequestDTO.getModuleId();
        String loginId = licenseRequestDTO.getLoginId();
        String businessUnit = licenseRequestDTO.getBusinessUnit();
        String qaVersion = TARGET_TIPQA_VERSION;  //licenseRequestDTO.getQaVersion();
        boolean isLogout = licenseRequestDTO.getIsLogout();

        TipQALicenseInfo licenseInfo = licenseDAO.getLicense(
                businessUnit, qaVersion, absoluteContextPath);

        StringBuilder sb = new StringBuilder();
        
        //0. Verify License Validity, check for matching Version, CompanyId, along w/ Overdue
        // expiration date (past 30 days). Also verify Modbit for pre-7.8 version since there is no encryption
        sb.append("*License is Valid?: ").append(licenseInfo.isLicenseValid(qaVersion)).append(System.lineSeparator());
        sb.append("*License Expiration Date: ").append(licenseInfo.qaLicense.expiration).append(System.lineSeparator());

        //1. The application shall warn user when license has reached the expiration date  *True=Warning 
        sb.append("License is expired: ").append(licenseInfo.isExpired()).append(System.lineSeparator());

        //2. The application shall terminate when license expiration date has reached 30 days overdue  *True=Error
        sb.append("*License is over due pased 30 days (ExpirationOverdue)? ").append(licenseInfo.isExpirationOverdue()).append(System.lineSeparator());

        //Not sure if we need to do this in the web? probably not!
        //3. The application shall block users from running a module that is not licensed
        sb.append("*Module AC is licensed?: ").append(licenseInfo.qaLicense.ac).append(System.lineSeparator()); 
        sb.append("*Module AM is licensed?: ").append(licenseInfo.qaLicense.am).append(System.lineSeparator()); 
        //and so on...

        //5. The application shall allow a concurrent license user to be logged on to more than one computer as configured in Global Product settings
        sb.append("*Max Login Computers: ").append(licenseInfo.getMaxLoginComputers()).append(System.lineSeparator());

        //isUserAlreadyLoggedIn
        boolean userAlreadyLoggedIn = licenseDAO.getUserAlreadyLoggedIn(loginId, client, moduleId);
        licenseInfo.setUserAlreadyLoggedIn(userAlreadyLoggedIn);
        sb.append("*User already logged-in?: ").append(licenseInfo.isUserAlreadyLoggedIn()).append(System.lineSeparator());

        //getUserCount
        int userCount = licenseDAO.getUserCount();
        sb.append("*Current User Count: ").append(userCount).append(System.lineSeparator());
        licenseInfo.setUserCount(userCount);
        sb.append("*User Count Exceeded?: ").append(licenseInfo.isUserCountExceeded()).append(System.lineSeparator());

        //getComputerCount for a LoginId
        int computerCount = licenseDAO.getComputerCount(loginId, moduleId);
        sb.append("*Computer Count: ").append(computerCount).append(" for loginId: ").append(loginId).append(System.lineSeparator());
        licenseInfo.setComputerCount(computerCount);
        sb.append("*Computer Count Exceeded?: ").append(licenseInfo.isComputerCountExceeded()).append(System.lineSeparator());

        //6.  The application shall display a warning message for every user that exceeds license count, adding a 3 second delay per user over the license count, up to a 10% buffer
        //7.  The application shall add a 1 min delay to the warning message per user exceeding the 10% buffer 
        //8.  The application shall block all users over the licensed user count from entering the system if licensed user count has been exceeded by 20% 3 times in a month (measured in days)
        long overageCount = licenseDAO.getOverageCount((int)Math.round(licenseInfo.qaLicense.modSeats * 1.2));  //20% buffer
        licenseInfo.setOverageCount(overageCount);
        sb.append("*Overage Count: ").append(overageCount).append(System.lineSeparator());
        
        boolean overageCountExceeded = licenseInfo.isOverageCountExceeded();
        sb.append("*Overage Count Exceeded?: ").append(overageCountExceeded).append(System.lineSeparator());
        
        int overageDelayInSeconds = licenseInfo.getOverageDelayInSeconds();
        sb.append("*GetOverageDelayInSeconds: ").append(overageDelayInSeconds).append(System.lineSeparator());
        sb.append("*Net overgage delay in seconds: ").append(overageCountExceeded ? overageDelayInSeconds : 0).append(System.lineSeparator());

//        boolean resp = licenseDAO.mergeAudit(client, moduleId, loginId, businessUnit, isLogout);
//        sb.append("*Audit Update: ").append(resp ? "Successful" : "Failed!").append(System.lineSeparator());

        
        //Sync up the G_AUDIT: Insert or Update on login, Delete on logout
        boolean resp = licenseDAO.syncAudit(client, moduleId, loginId, businessUnit, isLogout);
        sb.append("*Sync Audit: ").append(resp ? "Successful" : "Failed!").append(System.lineSeparator());
       
        
        //Sync up the G_AUDIT_HOURLY_CNT:  This will be set up as a spring framework scheduling timed task
        resp = licenseDAO.syncHourlyAudit();
        sb.append("*Sync Hourly Audit Counts: ").append(resp ? "Successful" : "Failed!").append(System.lineSeparator());

        
        //Sync up the aggregate G_AUDIT_HOURLY_CNT:  This will be set up as a spring framework scheduling timed task
        resp = licenseDAO.syncAggregateHourlyAudit();
        sb.append("*Sync Aggregate Hourly Audit Counts: ").append(resp ? "Successful" : "Failed!").append(System.lineSeparator());

        logger.debug(sb.toString());

        //For debugging only---
        //str = sb + licenseInString + System.lineSeparator();

//        if (licenseInString != null){
//            String decodeString = decode(licenseInString, license.tqaLicense.InstanceID, license.tqaLicense.Version);
//            System.out.println("after decode license string:");
//            System.out.println(decodeString);
//        }
        //str = sb + "*Computer Name: " +  InetAddress.getLocalHost().getHostName() + System.lineSeparator();
        //str = sb + "\r\nComputer Name (System.getenv(\"COMPUTERNAME\")): " + System.getenv("COMPUTERNAME");

        licenseResponseDTO.setInstanceID(licenseInfo.qaLicense.instanceID);
        licenseResponseDTO.setVersion(licenseInfo.qaLicense.version);
        licenseResponseDTO.setLocation(licenseInfo.qaLicense.location);
        licenseResponseDTO.setSiteName(licenseInfo.qaLicense.siteName);
        licenseResponseDTO.setModSeats(licenseInfo.qaLicense.modSeats);
        licenseResponseDTO.setExpiration(licenseInfo.qaLicense.expiration);
        licenseResponseDTO.setModuleSet(licenseInfo.qaLicense.moduleSet);
        
        //For pre-7.8
        if (qaVersion.compareTo(TipQALicenseInfo.TIPQA_VERSION_78) < 0) {
            //This is for debugging only, don't expose the licenseString otherwise!
            //licenseResponseDTO.setSerialNumber(licenseInfo.qaLicense.licenseString1
            //        + licenseInfo.qaLicense.licenseString1
            //        + licenseInfo.qaLicense.licenseString2
            //        + licenseInfo.qaLicense.licenseString3
            //        + licenseInfo.qaLicense.licenseString4
            //        + licenseInfo.qaLicense.licenseString5);
        }
        else {
            licenseResponseDTO.setIsNamedUser(licenseInfo.qaLicense.isNamedUser);
            licenseResponseDTO.setPsSeats(licenseInfo.qaLicense.psSeats);
            licenseResponseDTO.setSfeSeats(licenseInfo.qaLicense.sfeSeats);

            //This is for debugging only, don't expose the licenseString otherwise!
            //ObjectMapper mapper = new ObjectMapper();
            //String licenseInString = mapper.writeValueAsString(licenseInfo);
            //licenseResponseDTO.setSerialNumber(licenseInString);
        }

        licenseResponseDTO.setMessage(sb.toString());
        return licenseResponseDTO;
    }    
       
}
