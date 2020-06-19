// LINT_TAG 5892FBAF6E0C3C79FF1463555B5AE2143C7D5F70C88B5F4B920DC42016ACFD77
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

/**
 *
 * @author Paul
 */
public class AcSecurityGroupExt {

    private long acSecurityGroupPk;
    private String performSkillOverride;
    private String allowAccessSupplierAudit;
    private String allowAcAuditTrail;
    private String allowAcLabelPrint;
    private String allowFreeformToUser;
    // one-to-one
    @JsonIgnore
    private AcSecurityGroup acSecurityGroup;

    public AcSecurityGroupExt() {
        this.performSkillOverride = "F";
        this.allowAccessSupplierAudit = "F";
        this.allowAcAuditTrail = "F";
        this.allowAcLabelPrint = "F";
        this.allowFreeformToUser = "F";
    }

    public long getAcSecurityGroupPk() {
        return acSecurityGroupPk;
    }

    public void setAcSecurityGroupPk(long acSecurityGroupPk) {
        this.acSecurityGroupPk = acSecurityGroupPk;
    }

    public String getPerformSkillOverride() {
        return performSkillOverride;
    }

    public void setPerformSkillOverride(String performSkillOverride) {
        this.performSkillOverride = performSkillOverride;
    }

    public String getAllowAccessSupplierAudit() {
        return allowAccessSupplierAudit;
    }

    public void setAllowAccessSupplierAudit(String allowAccessSupplierAudit) {
        this.allowAccessSupplierAudit = allowAccessSupplierAudit;
    }

    public String getAllowAcAuditTrail() {
        return allowAcAuditTrail;
    }

    public void setAllowAcAuditTrail(String allowAcAuditTrail) {
        this.allowAcAuditTrail = allowAcAuditTrail;
    }

    public String getAllowAcLabelPrint() {
        return allowAcLabelPrint;
    }

    public void setAllowAcLabelPrint(String allowAcLabelPrint) {
        this.allowAcLabelPrint = allowAcLabelPrint;
    }

    public String getAllowFreeformToUser() {
        return allowFreeformToUser;
    }

    public void setAllowFreeformToUser(String allowFreeformToUser) {
        this.allowFreeformToUser = allowFreeformToUser;
    }

    // one-to-one
    public AcSecurityGroup getAcSecurityGroup() {
        return acSecurityGroup;
    }

    public void setAcSecurityGroup(AcSecurityGroup acSecurityGroup) {
        this.acSecurityGroup = acSecurityGroup;
    }


}
