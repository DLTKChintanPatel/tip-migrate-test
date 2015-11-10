//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class NonconformanceDTO {
    private String siteCode;
    private String ncnumber;
    private String businessUnit;
    private String ncType;
    private String ncStatus;
    private String ncPn;
    private Date ncDateCreat;
    private Date ncDateCls;
    private String ncLocation;
    private String ncProgramcode;
    private String ncSummary;

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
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

    public String getNcProgramcode() {
        return ncProgramcode;
    }

    public void setNcProgramcode(String ncProgramcode) {
        this.ncProgramcode = ncProgramcode;
    }

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }
}
