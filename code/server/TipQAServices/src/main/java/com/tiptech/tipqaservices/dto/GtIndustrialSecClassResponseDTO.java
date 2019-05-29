// LINT_TAG 19A6C67B9EC04AB91B03BFF3ED73E347AE1CEDB9799FED7B382B8A0806E3D0BA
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
public class GtIndustrialSecClassResponseDTO extends BaseDTO{
    
     private String industrialSecClass;
     private String industrialSecClassDesc;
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

    public String getIndustrialSecClass() {
        return industrialSecClass;
    }

    public void setIndustrialSecClass(String industrialSecClass) {
        this.industrialSecClass = industrialSecClass;
    }

    public String getIndustrialSecClassDesc() {
        return industrialSecClassDesc;
    }

    public void setIndustrialSecClassDesc(String industrialSecClassDesc) {
        this.industrialSecClassDesc = industrialSecClassDesc;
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
