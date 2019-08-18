// LINT_TAG AD15697B75FEA05807F14A48F2976CF6A2116B09A199A7BE18CABDB1A4308FC0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.Date;

public class ExportLicenseQueryRequestDTO {
    
    private String businessUnit;
    private String exportLicense;
    private String exportLicenseDesc;
    private String exportAgency;
    private String exportDestCountry;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)   
    private Date exportDatePreparedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)   
    private Date exportDatePreparedTo;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)   
    private Date exportDateValidFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)   
    private Date exportDateValidTo;
    private String exportType;
    private String pmddtcCode;
    @JsonProperty("RStatus")
    private String RStatus;
    private boolean includeChildBU;
    private String exportClassificationUs;
    private String exportClassificationUk;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getExportLicense() {
        return exportLicense;
    }

    public void setExportLicense(String exportLicense) {
        this.exportLicense = exportLicense;
    }

    public String getExportLicenseDesc() {
        return exportLicenseDesc;
    }

    public void setExportLicenseDesc(String exportLicenseDesc) {
        this.exportLicenseDesc = exportLicenseDesc;
    }

    public String getExportAgency() {
        return exportAgency;
    }

    public void setExportAgency(String exportAgency) {
        this.exportAgency = exportAgency;
    }

    public String getExportDestCountry() {
        return exportDestCountry;
    }

    public void setExportDestCountry(String exportDestCountry) {
        this.exportDestCountry = exportDestCountry;
    }

    public Date getExportDatePreparedFrom() {
        return exportDatePreparedFrom;
    }

    public void setExportDatePreparedFrom(Date exportDatePreparedFrom) {
        this.exportDatePreparedFrom = exportDatePreparedFrom;
    }

    public Date getExportDatePreparedTo() {
        return exportDatePreparedTo;
    }

    public void setExportDatePreparedTo(Date exportDatePreparedTo) {
        this.exportDatePreparedTo = exportDatePreparedTo;
    }

    public Date getExportDateValidFrom() {
        return exportDateValidFrom;
    }

    public void setExportDateValidFrom(Date exportDateValidFrom) {
        this.exportDateValidFrom = exportDateValidFrom;
    }

    public Date getExportDateValidTo() {
        return exportDateValidTo;
    }

    public void setExportDateValidTo(Date exportDateValidTo) {
        this.exportDateValidTo = exportDateValidTo;
    }

    public String getExportType() {
        return exportType;
    }

    public void setExportType(String exportType) {
        this.exportType = exportType;
    }

    public String getPmddtcCode() {
        return pmddtcCode;
    }

    public void setPmddtcCode(String pmddtcCode) {
        this.pmddtcCode = pmddtcCode;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public boolean isIncludeChildBU() {
        return includeChildBU;
    }

    public void setIncludeChildBU(boolean includeChildBU) {
        this.includeChildBU = includeChildBU;
    }

    public String getExportClassificationUs() {
        return exportClassificationUs;
    }

    public void setExportClassificationUs(String exportClassificationUs) {
        this.exportClassificationUs = exportClassificationUs;
    }

    public String getExportClassificationUk() {
        return exportClassificationUk;
    }

    public void setExportClassificationUk(String exportClassificationUk) {
        this.exportClassificationUk = exportClassificationUk;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (StringHelper.isNullorEmpty(this.getBusinessUnit())) {
            String message = "Export License query request expects a value for the following : \nReceived the values"
                    + ":\nBusinessUnit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
