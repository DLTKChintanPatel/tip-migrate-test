// LINT_TAG 6F1A8D19F58E27813EF4085AAC8022E4192DBB0357B4276BB1B9F349B1A452D2
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class ChToCAResultDTO {

    private String chnumber;
    private String canumber;
    private String caStatus;
    private String caSummary;
    private Date dateCreate;
    private String whoResp;

    public ChToCAResultDTO() {
    }

    public String getChnumber() {
        return chnumber;
    }

    public void setChnumber(String chnumber) {
        this.chnumber = chnumber;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public String getCaSummary() {
        return caSummary;
    }

    public void setCaSummary(String caSummary) {
        this.caSummary = caSummary;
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
}
