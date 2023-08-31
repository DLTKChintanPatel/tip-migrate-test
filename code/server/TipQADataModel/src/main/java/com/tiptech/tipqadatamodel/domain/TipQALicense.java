// LINT_TAG 5DB0D024948AF68F6FBCFE239A4056298ED527CAD5B75AA831ECBADB3B4D68E8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.Date;

/**
 *
 * @author mob
 */
//The name of this subclass is important to mathup with incoming json
public class TipQALicense {

    @JsonProperty("version")
    public String version; //

    //@JsonFormat(shape=JsonFormat.Shape.STRING, pattern="yyyy-MM-dd HH:mm a z")
    @JsonProperty("expiration")
    public Date expiration;
    @JsonProperty("instanceID")
    public String instanceID;
    @JsonProperty("siteName")
    public String siteName;
    @JsonProperty("location")
    public String location;

    @JsonProperty("modSeats")
    public long modSeats;

    @JsonProperty("licenseType")
    public String licenseType;

    @JsonIgnoreProperties("registrationID")
    private int RegistrationID; //NOPMD

    @JsonProperty("psSeats")
    public long psSeats;

    @JsonProperty("SFESeats")
    public long sfeSeats;

    public boolean isNamedUser;
    public long moduleSet;

    @JsonProperty("AC")
    public boolean ac;

    @JsonProperty("AM")
    public boolean am;

    @JsonProperty("CA")
    public boolean ca;

    @JsonProperty("CH")
    public boolean ch;

    @JsonProperty("DM")
    public boolean dm;

    @JsonProperty("GT")
    public boolean gt;

    @JsonProperty("IP")
    public boolean ip;

    @JsonProperty("MES")
    public boolean mes;

    @JsonProperty("NC")
    public boolean nc;

    @JsonProperty("PS")
    public boolean ps;

    @JsonProperty("RI")
    public boolean ri;

    @JsonProperty("SFE")
    public boolean sfe;
    
    @JsonProperty("TCM")
    public boolean tcm;

    @JsonProperty("SN")
    public boolean sn;

    @JsonProperty("SPC")
    public boolean spc;

    @JsonProperty("SPR")
    public boolean spr;

    @JsonProperty("SR")
    public boolean sm;

    @JsonProperty("TI")
    public boolean ti;

    @JsonProperty("TM")
    public boolean tm;

    @JsonProperty("APQ")
    public boolean apq;

    @JsonProperty("IDeltek")
    public boolean iDeltek;

    @JsonProperty("IGeneric")
    public boolean iGeneric;

    @JsonProperty("IInfor")
    public boolean iInfor;

    @JsonProperty("IManu")
    public boolean iManu;

    @JsonProperty("IMSDAX")
    public boolean iMSDAX;

    @JsonProperty("IOracle")
    public boolean iOracle;

    @JsonProperty("ISAP")
    public boolean iSAP;

    @JsonProperty("ID365")
    public boolean iD365;
    
    @JsonProperty("SFS")
    public boolean sFS;

    @JsonProperty("SQMInternal")
    public long sQMInternal;
    
    @JsonProperty("SFSSeats")
    public long sFSSeats;

    @JsonProperty("FME")
    public boolean fme;

    @JsonProperty("RSK")
    public boolean rsk;

    @JsonProperty("ViewOnly")
    public boolean viewonlylicense;

    @JsonProperty("Customer")
    public boolean customerlicense;

    @JsonProperty("Supplier")
    public boolean supplierlicense;

    @JsonProperty("fleetManagement")
    public boolean fleetManagement;
    
    //Additional 7.7 properties and constructor:
    @JsonIgnore
    public String licenseString1;
    
    @JsonIgnore
    public String licenseString2;

    @JsonIgnore
    public String licenseString3;

    @JsonIgnore
    public String licenseString4;

    @JsonIgnore
    public String licenseString5;

    @JsonProperty("customerseats")
    public long customerseats;

    @JsonProperty("supplierseats")
    public long supplierseats;

    @JsonProperty("viewonlyseats")
    public long viewonlyseats;

    @JsonProperty("CM")
    public boolean cm;

    @JsonProperty("ID365")
    public boolean iD365;

    public TipQALicense() {
    }

    @JsonIgnore
    public TipQALicense(String licenseString) {
        //setLicenseString(licenseString);
        licenseString1 = licenseString.substring(0, 7);
        licenseString2 = licenseString.substring(7, 13);
        licenseString3 = licenseString.substring(13, 21);
        licenseString4 = licenseString.substring(21, 29);
        licenseString5 = licenseString.substring(29);
    }

//    @JsonIgnore
//    private String licenseString;
//
//    /**
//     * Get the value of licenseString
//     *
//     * @return the value of licenseString
//     */
//    @JsonIgnore
//    public String getLicenseString() {
//        return licenseString;
//    }
//
//    /**
//     * Set the value of licenseString
//     *
//     * @param licenseString new value of licenseString
//     */
//    @JsonIgnore
//    private void setLicenseString(String licenseString) {
//        this.licenseString = licenseString;
//    }


}
