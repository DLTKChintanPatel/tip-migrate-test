/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class CAListResultDTO {
     private Long casn;
     private String caType;
     private Boolean isCAViewOnly;
     private String siteCode;
     private String businessUnit;
     private String canumber;
     private String caStatus;
     private String mfgPartNumber;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date caDateCreat;
     private String caSummary;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date caDateReq;
     private Long caTypeRev;
     private String caPn;
     private long revision;
     private String whoModified;
     private Date dateModified;
     private String caWhoResp;
     
    public long getRevision() {
        return revision;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public String getCaWhoResp() {
        return caWhoResp;
    }
     
     
    public Long getCasn() {
        return casn;
    }

    public void setCasn(Long casn) {
        this.casn = casn;
    }
    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }
    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public Date getCaDateCreat() {
        return caDateCreat;
    }

    public void setCaDateCreat(Date caDateCreat) {
        this.caDateCreat = caDateCreat;
    }

    public String getCaSummary() {
        return caSummary;
    }

    public void setCaSummary(String caSummary) {
        this.caSummary = caSummary;
    }

    public Date getCaDateReq() {
        return caDateReq;
    }

    public void setCaDateReq(Date caDateReq) {
        this.caDateReq = caDateReq;
    }
    
    
    public Boolean getIsCAViewOnly() {
        return isCAViewOnly;
    }

    public void setIsCAViewOnly(Boolean isCAViewOnly) {
        this.isCAViewOnly = isCAViewOnly;
    }

    public Long getCaTypeRev() {
        return caTypeRev;
    }

    public void setCaTypeRev(Long caTypeRev) {
        this.caTypeRev = caTypeRev;
    }

    public String getCaPn() {
        return caPn;
    }

    public void setCaPn(String caPn) {
        this.caPn = caPn;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public void setCaWhoResp(String caWhoResp) {
        this.caWhoResp = caWhoResp;
    }
}
