//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

public class PortalNonconformanceResponseDTO extends BaseDTO{
    private String siteCode;
    private String ncNumber;
    private String businessUnit;
    private String ncType;
    private String ncStatus;
    private String ncPn;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date ncDateCreat;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date ncDateCls;
    private String ncLocation;
    private String ncProgramCode;
    private String ncSummary;

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public Date getNcDateCreat() {
        return ncDateCreat;
    }

    public void setNcDateCreat(Date ncDateCreat) {
        this.ncDateCreat = ncDateCreat;
    }

    public Date getNcDateCls() {
        return ncDateCls;
    }

    public void setNcDateCls(Date ncDateCls) {
        this.ncDateCls = ncDateCls;
    }

    public String getNcLocation() {
        return ncLocation;
    }

    public void setNcLocation(String ncLocation) {
        this.ncLocation = ncLocation;
    }

    public String getNcProgramCode() {
        return ncProgramCode;
    }

    public void setNcProgramCode(String ncProgramCode) {
        this.ncProgramCode = ncProgramCode;
    }

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }
}
