// LINT_TAG 594514E06A9972C7708B4240603EF934A39765769A451A71A8C39517893CF0E1
package com.tiptech.tipqadatamodel.dto;


import java.math.BigDecimal;

public class NcProcessreportHeaderContentDTO {
    private String ncNumber;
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
}
