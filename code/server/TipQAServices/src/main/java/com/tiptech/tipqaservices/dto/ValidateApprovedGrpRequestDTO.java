package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class ValidateApprovedGrpRequestDTO {
    private String loginid;
    private String responsibleForAppr;
    private String businessUnit;

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getResponsibleForAppr() {
        return responsibleForAppr;
    }

    public void setResponsibleForAppr(String responsibleForAppr) {
        this.responsibleForAppr = responsibleForAppr;
    }
    

}
