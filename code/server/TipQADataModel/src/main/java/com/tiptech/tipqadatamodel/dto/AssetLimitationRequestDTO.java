// LINT_TAG FB72717E77CF5FA49A63AE8E8D2E5D38A83D23EDE7B864D8FE66746A4660279B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author SriHarsha
 */
public class AssetLimitationRequestDTO extends BaseRequestDTO {

    public String toolLimitationCode;
    public String toolLimitationDesc;
    public String businessUnit;
    public String status;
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
        
  
    }

    @Override
    public String toString() {
        return "AssetLimitationRequestDTO{" + "toolLimitationCode=" + toolLimitationCode + ", toolLimitationDesc=" + toolLimitationDesc + ", businessUnit=" + businessUnit + ", status=" + status + ", isNew=" + isNew + '}';
    }

}
