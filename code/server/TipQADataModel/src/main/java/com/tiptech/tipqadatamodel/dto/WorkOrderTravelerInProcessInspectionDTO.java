// LINT_TAG FD9EAC356D511986B3E1FAE64B050CFFD4AE49B2E039FF9AC824D57CCCEF7E70
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author CSD5597
 */
public class WorkOrderTravelerInProcessInspectionDTO {

    private String serialNumber;
    private BigDecimal stepOrder;
    private String whoModified;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date opDate;
    private String lotCode;
    private BigDecimal qtyAccepted;
    private String ncStatus;
    private String ncSummary;
    private String ncNumber;

    public WorkOrderTravelerInProcessInspectionDTO(Object[] element) {

        this.serialNumber = (String) element[0];
        this.stepOrder = (BigDecimal) element[1];
        this.whoModified = (String) element[2];
        this.opDate = (element[3] != null) ? (Date) element[3] : null;
        this.lotCode = (String) element[4];
        this.qtyAccepted = (BigDecimal) element[5];
        this.ncStatus = (String) element[6];
        this.ncSummary = (String) element[7];
        this.ncNumber = (String) element[8];

    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public BigDecimal getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(BigDecimal stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getOpDate() {
        return opDate;
    }

    public void setOpDate(Date opDate) {
        this.opDate = opDate;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    @Override
    public String toString() {
        return "WorkOrderTravelerInProcessInspectionDTO{" +
                "serialNumber='" + serialNumber + '\'' +
                ", stepOrder=" + stepOrder +
                ", whoModified='" + whoModified + '\'' +
                ", opDate=" + opDate +
                ", lotCode='" + lotCode + '\'' +
                ", qtyAccepted=" + qtyAccepted +
                ", ncStatus='" + ncStatus + '\'' +
                ", ncSummary='" + ncSummary + '\'' +
                ", ncNumber='" + ncNumber + '\'' +
                '}';
    }
}
