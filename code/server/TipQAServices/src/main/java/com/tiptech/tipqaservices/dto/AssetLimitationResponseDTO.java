// LINT_TAG DAEE1D3A4DFEBD6330C6AB75FBCCBF414E0B11B0F92154DE485FA5DF44934C09
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author SriHarsha
 */
public class AssetLimitationResponseDTO extends BaseDTO {
    
    private String toolLimitationCode;
     private String toolLimitationDesc;
     private String businessUnit;
     @JsonProperty("rstatus")
     private String rstatus;
     private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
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
     
     
     
    /*private List<GtToolLimitations> gtToolLimitationsList;
    private GtToolLimitations gtToolLimitations;

    public List<GtToolLimitations> getGtToolLimitationsList() {
        return gtToolLimitationsList;
    }

    public void setGtToolLimitationsList(List<GtToolLimitations> gtToolLimitationsList) {
        this.gtToolLimitationsList = gtToolLimitationsList;
    }

    public GtToolLimitations getGtToolLimitations() {
        return gtToolLimitations;
    }

    public void setGtToolLimitations(GtToolLimitations gtToolLimitations) {
        this.gtToolLimitations = gtToolLimitations;
    }*/

    public String getToolLimitationCode() {
        return toolLimitationCode;
    }

    public void setToolLimitationCode(String toolLimitationCode) {
        this.toolLimitationCode = toolLimitationCode;
    }

    public String getToolLimitationDesc() {
        return toolLimitationDesc;
    }

    public void setToolLimitationDesc(String toolLimitationDesc) {
        this.toolLimitationDesc = toolLimitationDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRstatus() {
        return rstatus;
    }

    public void setRstatus(String rstatus) {
        this.rstatus = rstatus;
    }
}
