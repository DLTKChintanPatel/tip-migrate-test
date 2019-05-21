// LINT_TAG 76540862A8E264577AD4AD08D499405F8D94332BFB2656615654DF890F943118
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author SriHarsha
 */
public class GtFedSupplyClassResponseDTO extends BaseDTO{
    
    private String fedSupplyClass;
     private String fedSupplyClassDesc;
     private String businessUnit;
     private String status;
    private String revisedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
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

    public String getFedSupplyClass() {
        return fedSupplyClass;
    }

    public void setFedSupplyClass(String fedSupplyClass) {
        this.fedSupplyClass = fedSupplyClass;
    }

    public String getFedSupplyClassDesc() {
        return fedSupplyClassDesc;
    }

    public void setFedSupplyClassDesc(String fedSupplyClassDesc) {
        this.fedSupplyClassDesc = fedSupplyClassDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
     
     
}
