// LINT_TAG BFBB05044E72AF2879E753E0DBFB25232667810673BAC08909057EBB4BB4810E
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

    @JsonProperty("Version")
    public String version; //

    //@JsonFormat(shape=JsonFormat.Shape.STRING, pattern="yyyy-MM-dd HH:mm a z")
    @JsonProperty("Expiration")
    public Date expiration;
    @JsonProperty("InstanceID")
    public String instanceID;
    @JsonProperty("SiteName")
    public String siteName;
    @JsonProperty("Location")
    public String location;
    @JsonIgnore
    public boolean RSK;

    public boolean SPR;
    @JsonProperty("ModSeats")
    public long modSeats;

    @JsonProperty("LicenseType")
    public String licenseType;

    @JsonIgnoreProperties("RegistrationID")
    private int RegistrationID;

    @JsonProperty("PSSeats")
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
    public boolean sr;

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
    
    @JsonProperty("SFS")
    public boolean sFS;
    
    @JsonProperty("SQM")
    public boolean sQM;
    
    @JsonProperty("SQMSeats")
    public long sQMSeats;

    @JsonProperty("SQMInternal")
    public long sQMInternal;
    
    @JsonProperty("SFSSeats")
    public long sFSSeats;

   // @JsonProperty("FME")
   @JsonIgnore
    public boolean fme;

   // @JsonProperty("RSK")
   @JsonIgnore
    public boolean rsk;

    //@JsonProperty("ViewOnly")
    @JsonIgnore
    public boolean viewonlylicense;

    //@JsonProperty("Customer")
    @JsonIgnore
    public boolean customerlicense;

    //@JsonProperty("Supplier")
    @JsonIgnore
    public boolean supplierlicense;
    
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

    //@JsonProperty("customerseats")
    @JsonIgnore
    public int customerseats;

    //@JsonProperty("supplierseats")
    @JsonIgnore
    public int supplierseats;

   // @JsonProperty("viewonlyseats")
   @JsonIgnore
    public int viewonlyseats;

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
