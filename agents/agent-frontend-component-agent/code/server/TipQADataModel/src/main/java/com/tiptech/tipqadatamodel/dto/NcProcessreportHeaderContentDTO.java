// LINT_TAG 6A069E199E718BB80CE62286822FDADF520AF9FA07909BF4773830D3117F4528
package com.tiptech.tipqadatamodel.dto;


import java.math.BigDecimal;

public class NcProcessreportHeaderContentDTO {
    private String ncNumber;
    private String businessUnit;
    private String ncWhoRespName;
    private String ncWhoInspName;
    private String revision;
    private BigDecimal ncQtyNc;
    private String ncStatus;
    private String ncWhoResp;
    private String ncInspector;

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getRevision() {
        return revision;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }

    public BigDecimal getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(BigDecimal ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public String getNcInspector() {
        return ncInspector;
    }

    public void setNcInspector(String ncInspector) {
        this.ncInspector = ncInspector;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNcWhoRespName() {
        return ncWhoRespName;
    }

    public void setNcWhoRespName(String ncWhoRespName) {
        this.ncWhoRespName = ncWhoRespName;
    }

    public String getNcWhoInspName() {
        return ncWhoInspName;
    }

    public void setNcWhoInspName(String ncWhoInspName) {
        this.ncWhoInspName = ncWhoInspName;
    }
}
