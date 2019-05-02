/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class GageRRAnalysisQueryRequestDTO extends BaseRequestDTO{
    private BigDecimal session;
    private String customer;
    private String partNumber;
    private BigDecimal nominal;
    private BigDecimal tolerancePlus;
    private BigDecimal toleranceMinus;
    private String gageNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateStartedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateStartedTo;
    private String performedBy;
    private String toolFamily;

    public BigDecimal getSession() {
        return session;
    }

    public void setSession(BigDecimal session) {
        this.session = session;
    }

    public String getCustomer() {
        return customer;
    }

    public void setCustomer(String customer) {
        this.customer = customer;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public BigDecimal getNominal() {
        return nominal;
    }

    public void setNominal(BigDecimal nominal) {
        this.nominal = nominal;
    }

    public BigDecimal getTolerancePlus() {
        return tolerancePlus;
    }

    public void setTolerancePlus(BigDecimal tolerancePlus) {
        this.tolerancePlus = tolerancePlus;
    }

    public BigDecimal getToleranceMinus() {
        return toleranceMinus;
    }

    public void setToleranceMinus(BigDecimal toleranceMinus) {
        this.toleranceMinus = toleranceMinus;
    }

    public String getGageNumber() {
        return gageNumber;
    }

    public void setGageNumber(String gageNumber) {
        this.gageNumber = gageNumber;
    }

    public Date getDateStartedFrom() {
        return dateStartedFrom;
    }

    public void setDateStartedFrom(Date dateStartedFrom) {
        this.dateStartedFrom = dateStartedFrom;
    }

    public Date getDateStartedTo() {
        return dateStartedTo;
    }

    public void setDateStartedTo(Date dateStartedTo) {
        this.dateStartedTo = dateStartedTo;
    }

    public String getPerformedBy() {
        return performedBy;
    }

    public void setPerformedBy(String performedBy) {
        this.performedBy = performedBy;
    }

    public String getToolFamily() {
        return toolFamily;
    }

    public void setToolFamily(String toolFamily) {
        this.toolFamily = toolFamily;
    }

  
    
    
}
