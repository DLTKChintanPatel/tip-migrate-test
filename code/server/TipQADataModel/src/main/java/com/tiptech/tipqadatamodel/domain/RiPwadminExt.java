// LINT_TAG 4ECE8BAE3EC64614CBAF194D3BC136ADECFDD9248800BFC19A85C07F78BEBD4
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
