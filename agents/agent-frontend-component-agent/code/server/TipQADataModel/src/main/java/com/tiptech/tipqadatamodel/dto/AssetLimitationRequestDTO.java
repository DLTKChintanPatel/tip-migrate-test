// LINT_TAG AB82C12AFB76D460C6B6F4B874A265649DE5985BB0B8749281E23CC11F072CE6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author SriHarsha
 */
public class AssetLimitationRequestDTO extends BaseRequestDTO {

    public String toolLimitationCode;
    public String toolLimitationDesc;
    public String businessUnit;
    @JsonProperty("rstatus")
    public String rstatus;
    public boolean isNew;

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

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
        
  
    }

    @Override
    public String toString() {
        return "AssetLimitationRequestDTO{" + "toolLimitationCode=" + toolLimitationCode + ", toolLimitationDesc=" + toolLimitationDesc + ", businessUnit=" + businessUnit + ", status=" + rstatus+ ", isNew=" + isNew + '}';
    }

}
