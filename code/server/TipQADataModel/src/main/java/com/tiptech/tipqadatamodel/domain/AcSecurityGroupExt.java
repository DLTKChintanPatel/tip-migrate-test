// LINT_TAG 4592BB57B15766BBF381EE1A156272A22565E26E3D82543A16B8CE32A67C6B54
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
