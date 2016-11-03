/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.LicenseDAO;
import com.tiptech.tipqadatamodel.domain.TipQALicenseInfo;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.LicenseResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.LicenseRequestDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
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

@Service(value = "LicenseService")
public class LicenseService {
    
    /** TODO!!! temporary hard code the version until it's coming from a manifest or some sort. */
    public static final String TARGET_TIPQA_VERSION = "7.9.6"; 
    
    final static Logger logger = LogManager.getLogger(LicenseService.class);    
    
    @Autowired
    private LicenseDAO licenseDAO;

    public LicenseResponseDTO verifyLicense(LicenseRequestDTO licenseRequestDTO, String absoluteContextPath) throws Exception {
        LicenseResponseDTO licenseResponseDTO = new LicenseResponseDTO();
        String client = licenseRequestDTO.getClient();
        String moduleId = licenseRequestDTO.getModuleId();
        String loginId = licenseRequestDTO.getLoginId();
        String businessUnit = licenseRequestDTO.getBusinessUnit();
        String qaVersion = TARGET_TIPQA_VERSION; 
        boolean isLogout = licenseRequestDTO.getIsLogout();

        TipQALicenseInfo licenseInfo = licenseDAO.getLicense(businessUnit, qaVersion, absoluteContextPath);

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
        licenseInfo.setUserCount(licenseDAO.getUserCount(moduleId));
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

    public LicenseResponseDTO removeAudit(LicenseRequestDTO licenseRequestDTO, String absoluteContextPath) throws Exception {
        LicenseResponseDTO licenseResponseDTO = new LicenseResponseDTO();
        String client = licenseRequestDTO.getClient();
        String moduleId = licenseRequestDTO.getModuleId();
        String loginId = licenseRequestDTO.getLoginId();
        String businessUnit = licenseRequestDTO.getBusinessUnit();
        String qaVersion = TARGET_TIPQA_VERSION;  //licenseRequestDTO.getQaVersion();
        boolean isLogout = licenseRequestDTO.getIsLogout();

        TipQALicenseInfo licenseInfo = licenseDAO.getLicense(businessUnit, qaVersion, absoluteContextPath);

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

}
