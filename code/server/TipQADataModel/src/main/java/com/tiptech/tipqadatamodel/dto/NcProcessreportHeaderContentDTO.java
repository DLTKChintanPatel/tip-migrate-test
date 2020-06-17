// LINT_TAG A029E4669D1C92755C0CFB8DD2F097729F31D260871083318523DB3520281FA1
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
