// LINT_TAG A274F84A857C540F65C27C0A35CAE2FB6BD2FD1ED101A3C3AA92A8566514BD88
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

    private String toolLimitationCode;
    private String toolLimitationDesc;
    private String businessUnit;
    private String status;
    private boolean isNew;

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

}
