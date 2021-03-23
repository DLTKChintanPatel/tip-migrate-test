package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

public class NcPwadminExt {
    private long ncPwadminPk;
    private String businessUnit;
    private String securityGroup;
    private String allowModifyNcWorkflow;

    @JsonIgnore
    private NcPwadmin ncPwadmin;

    //set default values
    public NcPwadminExt() {
        this.allowModifyNcWorkflow = "T";
    }

    public long getNcPwadminPk() {
        return ncPwadminPk;
    }

    public void setNcPwadminPk(long ncPwadminPk) {
        this.ncPwadminPk = ncPwadminPk;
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

    public String getAllowModifyNcWorkflow() {
        return allowModifyNcWorkflow;
    }

    public void setAllowModifyNcWorkflow(String allowModifyNcWorkflow) {
        this.allowModifyNcWorkflow = allowModifyNcWorkflow;
    }

    public NcPwadmin getNcPwadmin() {
        return ncPwadmin;
    }

    public void setNcPwadmin(NcPwadmin ncPwadmin) {
        this.ncPwadmin = ncPwadmin;
    }
}
