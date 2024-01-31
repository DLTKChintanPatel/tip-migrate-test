// LINT_TAG F84780F5983AECA04AA0F3A52800AC8ADF25EDD4AE83C6F0C1D9DA977E8DF05E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rahman
 */
public class CAdataForNcToCaReport {
    private String caNumber;
    private String caStatus;
    private String caAssignedTo;
    private String caSummary;
    private BigDecimal qualityNC;
    private Date caDateCreate;

    public String getCaNumber() {
        return caNumber;
    }

    public void setCaNumber(String caNumber) {
        this.caNumber = caNumber;
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public String getCaAssignedTo() {
        return caAssignedTo;
    }

    public void setCaAssignedTo(String caAssignedTo) {
        this.caAssignedTo = caAssignedTo;
    }

    public String getCaSummary() {
        return caSummary;
    }

    public void setCaSummary(String caSummary) {
        this.caSummary = caSummary;
    }

    public BigDecimal getQualityNC() {
        return qualityNC;
    }

    public void setQualityNC(BigDecimal qualityNC) {
        this.qualityNC = qualityNC;
    }

    public Date getCaDateCreate() {
        return caDateCreate;
    }

    public void setCaDateCreate(Date caDateCreate) {
        this.caDateCreate = caDateCreate;
    }
}
