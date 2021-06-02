// LINT_TAG 986889C9DF815196D508C41F8EC7A1273CDF9103D694B8C757B99F0F6D5B7723
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

public class RiPwadminExt extends DomainBase {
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
