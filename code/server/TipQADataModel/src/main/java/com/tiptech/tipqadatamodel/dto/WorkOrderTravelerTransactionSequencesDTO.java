// LINT_TAG 424F43F94FA4F92B2294E49A8514CDA5EC061785B3D3F25B57002957C1A08FDC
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
public class WorkOrderTravelerTransactionSequencesDTO {

    private String serialNumber;
    private BigDecimal stepOrder;
    private String whoModified;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date opDate;
    private String lotCode;
    private BigDecimal dateCodeQty;
    private String deffectNumber;
    private String ncStatus;
    private String ncSummary;
    private String ncNumber;

    public WorkOrderTravelerTransactionSequencesDTO(Object[] element) {

        this.serialNumber = (String) element[0];
        this.stepOrder = (BigDecimal) element[1];
        this.whoModified = (String) element[2];
        this.opDate = (element[3] != null) ? (Date) element[3] : null;
        this.lotCode = (String) element[4];
        this.dateCodeQty = (BigDecimal) element[5];
        this.deffectNumber = (String) element[6];
        this.ncStatus = (String) element[7];
        this.ncSummary = (String) element[8];
        this.ncNumber = (String) element[9];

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

    public BigDecimal getDateCodeQty() {
        return dateCodeQty;
    }

    public void setDateCodeQty(BigDecimal dateCodeQty) {
        this.dateCodeQty = dateCodeQty;
    }

    public String getDeffectNumber() {
        return deffectNumber;
    }

    public void setDeffectNumber(String deffectNumber) {
        this.deffectNumber = deffectNumber;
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
        return "WorkOrderTravelerTransactionSequencesDTO{" +
                "serialNumber='" + serialNumber + '\'' +
                ", stepOrder=" + stepOrder +
                ", whoModified='" + whoModified + '\'' +
                ", opDate=" + opDate +
                ", lotCode='" + lotCode + '\'' +
                ", dateCodeQty=" + dateCodeQty +
                ", deffectNumber='" + deffectNumber + '\'' +
                ", ncStatus='" + ncStatus + '\'' +
                ", ncSummary='" + ncSummary + '\'' +
                ", ncNumber='" + ncNumber + '\'' +
                '}';
    }
}
