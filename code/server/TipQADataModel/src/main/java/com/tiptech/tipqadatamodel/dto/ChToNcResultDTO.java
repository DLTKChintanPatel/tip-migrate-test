// LINT_TAG 44AF26A9EBE1EE614F1FB5044C514D222BD8CCE21E839581073480C2143A00A7
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

public class ChToNcResultDTO {

    private String chnumber;
    private String ncnumber;
    private String ncStatus;
    private BigDecimal ncQtyNc;
    private Date dateCreate;
    private String whoResp;
    private String ncSummary;

    public ChToNcResultDTO() {
    }

    public String getChnumber() {
        return chnumber;
    }

    public void setChnumber(String chnumber) {
        this.chnumber = chnumber;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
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

    public Date getDateCreate() {
        return dateCreate;
    }

    public void setDateCreate(Date dateCreate) {
        this.dateCreate = dateCreate;
    }

    public String getWhoResp() {
        return whoResp;
    }

    public void setWhoResp(String whoResp) {
        this.whoResp = whoResp;
    }

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }
}
