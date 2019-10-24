// LINT_TAG C9A61FB5B883446E74CC934D26902C967FF8E2E344FB1BB9F2CA664D729E49A9
package com.tiptech.tipqadatamodel.domain;


import java.math.BigDecimal;
import java.util.Date;

public class CAtoNCRelationDTO {
    private long casn;
    private String canumber;
    private Date caDateCreat;
    private String modLinkNum;
    private long modLinkSn;
    private String businessUnit;
    private String caPn;
    private String ncStatus;
    private BigDecimal ncQtyNc;
    private Date ncDateCreat;
    private String ncWhoResp;
    private String ncSummary;

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public Date getCaDateCreat() {
        return caDateCreat;
    }

    public void setCaDateCreat(Date caDateCreat) {
        this.caDateCreat = caDateCreat;
    }

    public String getModLinkNum() {
        return modLinkNum;
    }

    public void setModLinkNum(String modLinkNum) {
        this.modLinkNum = modLinkNum;
    }

    public long getModLinkSn() {
        return modLinkSn;
    }

    public void setModLinkSn(long modLinkSn) {
        this.modLinkSn = modLinkSn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCaPn() {
        return caPn;
    }

    public void setCaPn(String caPn) {
        this.caPn = caPn;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public BigDecimal getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(BigDecimal ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public Date getNcDateCreat() {
        return ncDateCreat;
    }

    public void setNcDateCreat(Date ncDateCreat) {
        this.ncDateCreat = ncDateCreat;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }
}
