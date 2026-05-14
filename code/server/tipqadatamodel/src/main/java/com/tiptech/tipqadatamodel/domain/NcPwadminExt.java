package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "NC_PWADMIN_EXT")
public class NcPwadminExt {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_PWADMIN_PK")
    private long ncPwadminPk;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "SECURITY_GROUP", nullable = false, length = 10)
    private String securityGroup;
    @Column(name = "ALLOW_MODIFY_NC_WORKFLOW", nullable = false, length = 1)
    private String allowModifyNcWorkflow;

    @JsonIgnore
    @Transient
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