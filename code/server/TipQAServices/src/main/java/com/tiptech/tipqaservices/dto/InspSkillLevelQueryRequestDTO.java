// LINT_TAG 7CD7D52E8D2DF5DAA47AADE3FFB8F55EF1332FB9BA59490F1B1E23CD2776B32F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class InspSkillLevelQueryRequestDTO extends BaseDTO{
    private String skillLevel;
    private String skillDesc;
    private String preSkillLevel;
    private String businessUnit;
    private String rStatus;
    private String appliesToAm;
    private String appliesToNc;
    private String appliesToCa;
    private String appliesToRi;
    private String appliesToGt;
    private String appliesToSn;
    private String appliesToIp;
    private String appliesToTm;
    private Boolean queryLbu = false;
    private String allowSupervisorOverride;

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getSkillDesc() {
        return skillDesc;
    }

    public void setSkillDesc(String skillDesc) {
        this.skillDesc = skillDesc;
    }

    public String getPreSkillLevel() {
        return preSkillLevel;
    }

    public void setPreSkillLevel(String preSkillLevel) {
        this.preSkillLevel = preSkillLevel;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getAppliesToAm() {
        return appliesToAm;
    }

    public void setAppliesToAm(String appliesToAm) {
        this.appliesToAm = appliesToAm;
    }

    public String getAppliesToNc() {
        return appliesToNc;
    }

    public void setAppliesToNc(String appliesToNc) {
        this.appliesToNc = appliesToNc;
    }

    public String getAppliesToCa() {
        return appliesToCa;
    }

    public void setAppliesToCa(String appliesToCa) {
        this.appliesToCa = appliesToCa;
    }

    public String getAppliesToRi() {
        return appliesToRi;
    }

    public void setAppliesToRi(String appliesToRi) {
        this.appliesToRi = appliesToRi;
    }

    public String getAppliesToGt() {
        return appliesToGt;
    }

    public void setAppliesToGt(String appliesToGt) {
        this.appliesToGt = appliesToGt;
    }

    public String getAppliesToSn() {
        return appliesToSn;
    }

    public void setAppliesToSn(String appliesToSn) {
        this.appliesToSn = appliesToSn;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToTm() {
        return appliesToTm;
    }

    public void setAppliesToTm(String appliesToTm) {
        this.appliesToTm = appliesToTm;
    }

    public Boolean getQueryLbu() {
        return queryLbu;
    }

    public void setQueryLbu(Boolean queryLbu) {
        this.queryLbu = queryLbu;
    }

    public String getAllowSupervisorOverride() {
        return allowSupervisorOverride;
    }

    public void setAllowSupervisorOverride(String allowSupervisorOverride) {
        this.allowSupervisorOverride = allowSupervisorOverride;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
