// LINT_TAG A65BEF8871401DA11C2CE5D28CB696493F13F4988C348EF5558C3B41CB80C523
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

/**
 *
 * @author SriHarsha
 */
public class GtIntervalResponseDTO extends BaseDTO {

    private long gtIntervalPk;
    private String intervalType;
     private String intervalDesc;
     private String alwInterQtyCheckInUpdate;
     private String alwInterQtyPmUpdate;
     private String status;
    private String businessUnit;
    private String revisedBy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
     private Date dateRevised;

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getIntervalType() {
        return intervalType;
    }

    public void setIntervalType(String intervalType) {
        this.intervalType = intervalType;
    }

    public String getIntervalDesc() {
        return intervalDesc;
    }

    public void setIntervalDesc(String intervalDesc) {
        this.intervalDesc = intervalDesc;
    }

    public String getAlwInterQtyCheckInUpdate() {
        return alwInterQtyCheckInUpdate;
    }

    public void setAlwInterQtyCheckInUpdate(String alwInterQtyCheckInUpdate) {
        this.alwInterQtyCheckInUpdate = alwInterQtyCheckInUpdate;
    }

    public String getAlwInterQtyPmUpdate() {
        return alwInterQtyPmUpdate;
    }

    public void setAlwInterQtyPmUpdate(String alwInterQtyPmUpdate) {
        this.alwInterQtyPmUpdate = alwInterQtyPmUpdate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getGtIntervalPk() {
        return this.gtIntervalPk;
    }

    public void setGtIntervalPk(long gtIntervalPk) {
        this.gtIntervalPk = gtIntervalPk;
    }
     
    
}
