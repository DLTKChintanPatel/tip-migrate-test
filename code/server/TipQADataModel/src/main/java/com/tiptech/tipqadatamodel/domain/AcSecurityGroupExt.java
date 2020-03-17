// LINT_TAG D898DEA7C067E7BD728070B414BACDD0A2600D4C9D33FA6DC347C94A93F93228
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
    private String restrictAcAuditTrail;
    private String restrictAcLabelPrint;
    // one-to-one
    @JsonIgnore
    private AcSecurityGroup acSecurityGroup;

    public AcSecurityGroupExt() {
        this.performSkillOverride = "F";
        this.allowAccessSupplierAudit = "F";
        this.restrictAcAuditTrail = "F";
        this.restrictAcLabelPrint = "F";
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

    // one-to-one
    public AcSecurityGroup getAcSecurityGroup() {
        return acSecurityGroup;
    }

    public void setAcSecurityGroup(AcSecurityGroup acSecurityGroup) {
        this.acSecurityGroup = acSecurityGroup;
    }


}
