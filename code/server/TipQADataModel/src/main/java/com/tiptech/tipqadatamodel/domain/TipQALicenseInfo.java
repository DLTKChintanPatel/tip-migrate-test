// LINT_TAG 44BC5CB1C52AA8285796AE4E0A5AE1B998534EE86CE2C01F8A05034861AE7258
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.util.Date;
import java.util.GregorianCalendar;
import java.util.concurrent.TimeUnit;

/**
 *
 * @author mob
 */

public class TipQALicenseInfo {

    final static Logger logger = LogManager.getLogger(TipQALicenseInfo.class);

    //Only used for conditional checks whether < 7.8 OR >= 7.8
    @JsonIgnore
    public static final String TIPQA_VERSION_78 = "7.8.0";

    @JsonProperty("TQALicense")
    public TipQALicense qaLicense;
    
    @JsonIgnore
    private String companyId;

    @JsonIgnore
    private int maxLoginComputers;  //MAX_LOGIN_COMPUTERS

    @JsonIgnore
    private long overageCount;
    
    //Computer count per login
    @JsonIgnore
    private int computerCount;

    @JsonIgnore
    private boolean userAlreadyLoggedIn;

    
    //Total user count
    @JsonIgnore
    private int userCount;

    public TipQALicenseInfo() {
    }
    
    //For 7.7.x
    //@JsonIgnore
    public TipQALicenseInfo(String licenseString, String qaVersion, String companyId, String siteName, String location, long modSeats, Date currentDBDate) {
        this.companyId = companyId;
        this.qaLicense = new TipQALicense(licenseString);
        this.qaLicense.version = getNormalizedVersion(qaVersion);
        this.qaLicense.instanceID = companyId;
        this.qaLicense.siteName = siteName;
        this.qaLicense.location = location;
        this.qaLicense.modSeats = modSeats;
        
        setLicenseExpirationDate(qaVersion, currentDBDate);
    }
    
    //For 7.7.x: Check the Expiration date and set in qaLicense
    private void setLicenseExpirationDate(String qaVersion, Date currentDBDate) {
        //Return base Seed Number from Company ID, QA Version and Seat count, this
        // is used to affect value of the DateOffset
        int serialSeed = getSerialSeed(qaVersion);

        //For testing the checksum, we need ModBit to include the dateoffset
        long dateOffset = convertHexStringToLong(qaLicense.licenseString2);
        
        //Remove Seed for date when we're comparing and displaying it
        long longDate = dateOffset - serialSeed;
        logger.debug("longDate=" + longDate);

        //Delphi's date as float is the number of days since Dec31'1899
        Date dateOfExpiration = getDateSince1900(longDate);
        logger.debug("Date Of Expiration: " + dateOfExpiration);

        qaLicense.expiration = dateOfExpiration;

        if (dateOfExpiration.after(currentDBDate)) {
            logger.debug("License date is valid");
        }
    }

    //Only For 7.7.x: Check the ModBit and set the moduleSet in qaLicense
    private boolean isModBitValid(String qaVersion) {
        //Return base Seed Number from Company ID, QA Version and Seat count, this
        // is used to affect value of the DateOffset
        int serialSeed = getSerialSeed(qaVersion);

        // dateoffset used to encrypt includes the seed, so the seed needs to stay in
        //  the offset for decrypting
        long dateOffset = convertHexStringToLong(qaLicense.licenseString2);

        //ModBitCheck
        long iMod = convertHexStringToLong(qaLicense.licenseString4);
        long modBitCheck = iMod - dateOffset;
        qaLicense.moduleSet = modBitCheck;
        
        long chksum = getCheckSum(qaLicense.location, qaLicense.siteName, iMod, serialSeed);
        
        boolean resp = (chksum == convertHexStringToLong(qaLicense.licenseString1));
        
        if (resp) {
            String specChk = Long.toString(getCheckSum(qaLicense.licenseString3, "", 0, serialSeed));
            resp = (qaLicense.licenseString5.equals(specChk.substring(specChk.length()-1)));
        }
        logger.debug("ModBitCheck=" + modBitCheck);
        logger.debug(resp ? "License Is Valid!": "License is not Valid!!!");
        
        return resp;
    }

    //For 7.8.x and up, no constructor; use JSON mapper instead
    public TipQALicense getQaLicense() {
        return qaLicense;
    }

    //For 7.8.x and up, no constructor; use JSON mapper instead
    public void setQaLicense(TipQALicense qaLicense) {
        this.qaLicense = qaLicense;
    }

    @JsonIgnore
    public String getCompanyId() {
        return companyId;
    }

    @JsonIgnore
    public void setCompanyId(String companyId) {
        this.companyId = companyId;
    }

    @JsonIgnore
    public int getMaxLoginComputers() {
        return maxLoginComputers;
    }

    @JsonIgnore
    public void setMaxLoginComputers(int maxLoginComputers) {
        this.maxLoginComputers = maxLoginComputers;
    }

    @JsonIgnore
    public long getOverageCount() {
        return overageCount;
    }

    @JsonIgnore
    public void setOverageCount(long overageCount) {
        this.overageCount = overageCount;
    }

    @JsonIgnore
    public int getComputerCount() {
        return computerCount;
    }

    @JsonIgnore
    public void setComputerCount(int computerCount) {
        this.computerCount = computerCount;
    }

    @JsonIgnore
    public boolean isUserAlreadyLoggedIn() {
        return userAlreadyLoggedIn;
    }

    @JsonIgnore
    public void setUserAlreadyLoggedIn(boolean userAlreadyLoggedIn) {
        this.userAlreadyLoggedIn = userAlreadyLoggedIn;
    }

    @JsonIgnore
    public boolean hasSfsLicense() {
        return this.qaLicense.sFS;
    }
    
    @JsonIgnore
    public boolean hasACLicense() {
        return this.qaLicense.ac;
    }
    
    @JsonIgnore
    public boolean hasAMLicense() {
        return this.qaLicense.am;
    }
 
    @JsonIgnore
    public boolean hasCALicense() {
        return this.qaLicense.ca;
    }    
    
    @JsonIgnore
    public boolean hasCHLicense() {
        return this.qaLicense.ch;
    }
    
    @JsonIgnore
    public boolean hasDMLicense() {
        return this.qaLicense.dm;
    }
    
    @JsonIgnore
    public boolean hasGTLicense() {
        return this.qaLicense.gt;
    }
    
    @JsonIgnore
    public boolean hasIPLicense() {
        return this.qaLicense.ip;
    }
    
    @JsonIgnore
    public boolean hasMESLicense() {
        return this.qaLicense.mes;
    }
    
    @JsonIgnore
    public boolean hasNCLicense() {
        return this.qaLicense.nc;
    }
    
    @JsonIgnore
    public boolean hasPSLicense() {
        return this.qaLicense.ps;
    }
    
    @JsonIgnore
    public boolean hasRILicense() {
        return this.qaLicense.ri;
    }
    
    @JsonIgnore
    public boolean hasSFELicense() {
        return this.qaLicense.sfe;
    }
    
    @JsonIgnore
    public boolean hasTCMLicense() {
        return this.qaLicense.tcm;
    }
    
    @JsonIgnore
    public boolean hasSNLicense() {
        return this.qaLicense.sn;
    }
    
    @JsonIgnore
    public boolean hasSPCLicense() {
        return this.qaLicense.spc;
    }
    
    @JsonIgnore
    public boolean hasSPRLicense() {
        return this.qaLicense.spr;
    }
    
    @JsonIgnore
    public boolean hasSMLicense() {
        return this.qaLicense.sm;
    }
    
    @JsonIgnore
    public boolean hasTILicense() {
        return this.qaLicense.ti;
    }
    
    @JsonIgnore
    public boolean hasTMLicense() {
        return this.qaLicense.tm;
    }
    
    @JsonIgnore
    public boolean hasAPQLicense() {
        return this.qaLicense.apq;
    }
    @JsonIgnore
    public boolean hasFMELicense() {
        return this.qaLicense.fme;
    }

    @JsonIgnore
    public boolean hasCMLicense() {
        return this.qaLicense.cm;
    }

    @JsonIgnore
    public boolean hasViewOnlyLicense() {
        return this.qaLicense.viewonlylicense;
    }

    @JsonIgnore
    public boolean hasCustomerLicense() {
        return this.qaLicense.customerlicense;
    }

    @JsonIgnore
    public boolean hasSupplierLicense() {
        return this.qaLicense.supplierlicense;
    }

    @JsonIgnore
    public boolean hasIDeltekLicense() {
        return this.qaLicense.iDeltek;
    }
    
    @JsonIgnore
    public boolean hasIGenericLicense() {
        return this.qaLicense.iGeneric;
    }
    
    @JsonIgnore
    public boolean hasIInforLicense() {
        return this.qaLicense.iInfor;
    }
    
    @JsonIgnore
    public boolean hasIManuLicense() {
        return this.qaLicense.iManu;
    }
    
    @JsonIgnore
    public boolean hasIMSDAXLicense() {
        return this.qaLicense.iMSDAX;
    }
    
    @JsonIgnore
    public boolean hasIOracleLicense() {
        return this.qaLicense.iOracle;
    }
    
    @JsonIgnore
    public boolean hasISAPLicense() {
        return this.qaLicense.iSAP;
    }
    
    @JsonIgnore
    public boolean hasSFSSeatsLicense() {
        return (this.qaLicense.sFSSeats > 0);
    }

    @JsonIgnore
    public boolean hasSupplierSeatsLicense() {
        return (this.qaLicense.supplierseats > 0);
    }

    @JsonIgnore
    public boolean hasFleetManagement() {
        return (this.qaLicense.fleetManagement);
    }
    
    @JsonIgnore
    public int getUserCount() {
        return userCount;
    }

    @JsonIgnore
    public void setUserCount(int userCount) {
        this.userCount = userCount;
    }


    //**** Helper functions ******************
    
    public int getSerialSeed(String qaVersion) {
        int x = 0;
        int seed = 0;

        String version = getNormalizedVersion(qaVersion);

        for (int i = 0; i < version.length(); i++) {
            x += (int)version.charAt(i);  //casting w/ int gives ascii value of char
        }

        x += qaLicense.modSeats;

        for (int i = 0; i < this.companyId.length(); i++) {
            seed += (x * (int)this.companyId.charAt(i));
        }
        
       return seed;
    }
    
    public long getCheckSum(String string1, String string2, long iMod, int seed) {
        long resp = 0;
        
        String s = string1 + string2;
        for (int i = 0; i < s.length(); i++) {
            resp += (int)s.charAt(i);  //casting w/ int gives ascii value of char
        }
        
        resp += iMod + seed;
        
        return resp;
    }
    
    private long convertHexStringToLong(String str) {
        long resp = -1;
        try {
            resp = Long.parseLong(str, 16);
        }    
        catch (NumberFormatException e) {
            logger.error("convertHexStringToLong: Ivalid license HexString " + e.getMessage());
        }
        return resp;
    }
    
    //http://onjavadev.blogspot.com/2007/05/days-elapsed-since-december-31-1899.html
    /**
     * Accepts a long value representing the number of days from 1899-12-31
     * and converts it into a Date object.
     *
     * @param days
     * @return dateSince1900
     */
    public static Date getDateSince1900(long days) {

        Date floorDate = new GregorianCalendar(1899, 11, 31, 00, 00).getTime();
        long floorAsMilliseconds = floorDate.getTime();

        long millisecondsInDay = (1000 * 60 * 60 * 24);
        long daysAsMilliseconds = days * millisecondsInDay;

        Date dateSince1900 = new Date(floorAsMilliseconds + daysAsMilliseconds);

        return dateSince1900;
    }

    /**
     * Accepts a Date object from which the number of days from 1899-12-31 is
     * then which select upon table columns containing dates stored with this
     * value. The value in columns such as this is actually the number of days
     * from 1899-12-31. This method of storing dates can improve database
     * performance, however, during research or manual selection of records
     * using a DB tool, the analyst must know to use values such as 38700
     * instead of 2005-12-15 when formatting the SQL statement.
     *
     * @param date
     * @return integer days
     */
    public static int getDaysSince1900(Date date) {

        //Tested against the follwing SQL statement:
        //select  date = DATEDIFF(day, '1899-12-31', '2005-12-15') = 38700
        //Today's date at time of test was 2005-12-15 yielding 38700 as diff
        Date floorDate = new GregorianCalendar(1899, 11, 31, 00, 00).getTime();
        long diff = date.getTime() - floorDate.getTime();
        long daysSince1900 = diff / (1000 * 60 * 60 * 24);

        //Convert to int (Stored in db as int)
        String ds = Long.toString(daysSince1900);
        int days = Integer.parseInt(ds);
        return days;
    }
    
    /**
     * This method does not make sense. We need to do a
     * software design review. 
     * Looks like the intent is verifying if the passed
     * version is same as the version info stored in the database.
     */
    @JsonIgnore
    private String getNormalizedVersion(String version) {
        String resp = version;
        /*Commenting since the below doesn't make sense */
//        if (resp != null) {
//            String[] splitString = resp.split("\\.");
//            resp = splitString[0] + "." + splitString[1] + "." + splitString[2];
//        }
        return resp;
    }

    @JsonIgnore
    public boolean isLicenseValid(String qaVersion, Date currentDBDate) {
        boolean resp = (qaLicense.version.equals(getNormalizedVersion(qaVersion)) && (companyId.equals(qaLicense.instanceID)) && (!isExpirationOverdue(currentDBDate)));
        if ((resp) && (qaVersion.compareTo(TIPQA_VERSION_78) < 0)) {
            resp = isModBitValid(qaVersion);
        }
        return resp;
    }
    
    @JsonIgnore
    public String verifyLicenseValidity(String qaVersion, boolean checkExpiration, Date currentDBDate) {
        String resp = "";
        if (!qaLicense.version.equals(getNormalizedVersion(qaVersion))) {
            resp = "License version is invalid";
        }
        else if (!companyId.equals(qaLicense.instanceID)) {
            resp = "Company Id is invalid";
        }
        else if ((checkExpiration) && isExpirationOverdue(currentDBDate)) {
            resp = "License is over due pased 30 days. License expiration date: " + qaLicense.expiration;
        } 
        //Also verify Modbit for pre-7.8 version since there is no encryption
//        else if (!isVersionAbove77 && !isModBitValid(qaVersion)) {
//            resp = "Invalid license";
//        }
        return resp;
    }
    
    @JsonIgnore
    private long getDiffInDays(Date currentDBDate) {
      return TimeUnit.DAYS.convert(((currentDBDate).getTime()- qaLicense.expiration.getTime()), TimeUnit.MILLISECONDS);
    }

    //1. The application shall warn user when license has reached the expiration date
    @JsonIgnore
    public boolean isExpired(Date currentDBDate) {
      return (getDiffInDays(currentDBDate) > 0);
    }

    //2. The application shall terminate when license expiration date has reached 30 days overdue
    @JsonIgnore
    public boolean isExpirationOverdue(Date currentDBDate) {
      return (getDiffInDays(currentDBDate) >= 30);
    }
    
    @JsonIgnore
    public boolean isComputerCountExceeded() {
        return (maxLoginComputers > 0) && (computerCount >= maxLoginComputers) && (!userAlreadyLoggedIn);
    }

    @JsonIgnore
    public boolean isOverageCountExceeded() {
        return (overageCount >= 3);
    }

    @JsonIgnore
    public boolean isUserCountExceeded(String moduleId) {
        if("SFE".equals(moduleId)) {
            return (userCount >= qaLicense.sfeSeats) && (!userAlreadyLoggedIn);
        } else {
            return (userCount >= qaLicense.modSeats) && (!userAlreadyLoggedIn);
        }
    }
    
    @JsonIgnore
    public int getOverageDelayInSeconds(long modSeats) {
        //modSeats is actually an integer but hibernate is setting as long in the class
        int totalUserCount = (this.userCount + 1);  //doesn't count current user, so +1
        int overage = Integer.max((totalUserCount - (int)modSeats), 0);// sanity check to ensure it's not a negative
        int buffer10p = (int)Math.round(modSeats * 1.1);  //10% buffer, how far you can go over with just a 3sec per delay, the rest are a 1 min per delay
        if (totalUserCount <= buffer10p) {
            return (overage * 3);
        }
        else {
            return ((buffer10p - (int)modSeats) * 3)  //the number of users over in the 10% range get a 3 sec delay
                    + ((totalUserCount - buffer10p) * 60);  //the rest get a 1 min delay.
        }
    }

    @JsonIgnore
    public boolean hasRSKLicense() {
        return this.qaLicense.rsk;
    }
    @JsonIgnore
    public boolean hasPSRLicense() {
        return this.qaLicense.spr;
    }
    @JsonIgnore
    public boolean hasID365License() {
        return this.qaLicense.iD365;
    }

}

