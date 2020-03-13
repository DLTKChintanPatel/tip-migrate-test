// LINT_TAG C188907201CCDA2B029D053B472E2AB0A7887672F82F83ED47D09E4D2C8DE819
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

/**
 *
 * @author Paul
 */
public class AcSecurityGroupExt {

    private long acSecurityGroupPk;
    private String performSkillOverride;
    private String restrictAcAuditTrail;
    private String restrictAcLabelPrint;
    // one-to-one
    @JsonIgnore
    private AcSecurityGroup acSecurityGroup;
    private String allowAccessSupplierAudit;

    public AcSecurityGroupExt() {
        this.performSkillOverride = "F";
        this.allowAccessSupplierAudit = "F";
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

    public AcSecurityGroup getAcSecurityGroup() {
        return acSecurityGroup;
    }

    public void setAcSecurityGroup(AcSecurityGroup acSecurityGroup) {
        this.acSecurityGroup = acSecurityGroup;
    }

    public String getAllowAccessSupplierAudit() {
        return allowAccessSupplierAudit;
    }

    public void setAllowAccessSupplierAudit(String allowAccessSupplierAudit) {
        this.allowAccessSupplierAudit = allowAccessSupplierAudit;
    }

    public String getRestrictAcAuditTrail() {
        return restrictAcAuditTrail;
    }

    public void setRestrictAcAuditTrail(String restrictAcAuditTrail) {
        this.restrictAcAuditTrail = restrictAcAuditTrail;
    }

    public String getRestrictAcLabelPrint() {
        return restrictAcLabelPrint;
    }

    public void setRestrictAcLabelPrint(String restrictAcLabelPrint) {
        this.restrictAcLabelPrint = restrictAcLabelPrint;
    }
}
