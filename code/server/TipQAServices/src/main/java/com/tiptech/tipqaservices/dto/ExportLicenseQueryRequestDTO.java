// LINT_TAG 98CD0B2BBE582FAC5AA5E4299E560AB9E02471441383D4BE40FFBFB7718B8254
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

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
    private String isLicenseDeleted;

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

    public String getIsLicenseDeleted() {
        return isLicenseDeleted;
    }

    public void setIsLicenseDeleted(String isLicenseDeleted) {
        this.isLicenseDeleted = isLicenseDeleted;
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
