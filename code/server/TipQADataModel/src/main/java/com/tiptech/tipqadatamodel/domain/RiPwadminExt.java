// LINT_TAG 41A97B7FC81C22A42F55C8BEC04E7D7D8E2A5BF70D63FC8351642AD5EA57E81F
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

public class RiPwadminExt {
    private long riPwadminPk;
    private String businessUnit;
    private String securityGroup;
    private String allowUserToEditSrcInsp;

    @JsonIgnore
    private RiPwadmin riPwadmin;

    //set default values
    public RiPwadminExt() {
        this.allowUserToEditSrcInsp = "T";
    }

    public long getRiPwadminPk() {
        return riPwadminPk;
    }

    public void setRiPwadminPk(long riPwadminPk) {
        this.riPwadminPk = riPwadminPk;
    }

    public String getAllowUserToEditSrcInsp() {
        return allowUserToEditSrcInsp;
    }

    public void setAllowUserToEditSrcInsp(String allowUserToEditSrcInsp) {
        this.allowUserToEditSrcInsp = allowUserToEditSrcInsp;
    }

    public RiPwadmin getRiPwadmin() {
        return riPwadmin;
    }

    public void setRiPwadmin(RiPwadmin riPwadmin) {
        this.riPwadmin = riPwadmin;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }
}
