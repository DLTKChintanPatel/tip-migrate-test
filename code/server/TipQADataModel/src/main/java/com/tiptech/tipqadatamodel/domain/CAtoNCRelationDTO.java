// LINT_TAG EBD1C378D81C70A663AF92863802B1372A62B4480CA42A2075B70C0545542F7E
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
    private String ncnumber;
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

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }
}
