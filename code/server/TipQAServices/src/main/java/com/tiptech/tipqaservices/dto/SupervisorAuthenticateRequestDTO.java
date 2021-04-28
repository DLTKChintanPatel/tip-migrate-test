// LINT_TAG E7B48D3F56C561C49827D740A9B3BA8C4827A98CD2DC604D889D022A93BFA75C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class SupervisorAuthenticateRequestDTO {
    private String loginId;
    private String password;
    private String businessUnit;
    private String approvalGroup;
    private boolean validateSuperviseOverride;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public boolean getValidateSuperviseOverride() {
        return validateSuperviseOverride;
    }

    public void setValidateSuperviseOverride(boolean validateSuperviseOverride) {
        this.validateSuperviseOverride = validateSuperviseOverride;
    }
}
