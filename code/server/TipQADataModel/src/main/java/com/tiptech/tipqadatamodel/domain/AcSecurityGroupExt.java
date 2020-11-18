// LINT_TAG 48F2D17C6B9F290F3081AF9AC32EDF23D2B25E6C895FBC27DB70304ADC68FCE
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
    private String allowDenyApqType;
    private String viewOnlySecurityGroup;

    // one-to-one
    @JsonIgnore
    private AcSecurityGroup acSecurityGroup;

    public AcSecurityGroupExt() {
        this.performSkillOverride = "F";
        this.allowAccessSupplierAudit = "F";
        this.allowAcAuditTrail = "F";
        this.allowAcLabelPrint = "F";
        this.allowFreeformToUser = "F";
        this.allowDenyApqType = "D";
        this.viewOnlySecurityGroup="F";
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

    public String getAllowDenyApqType() {
        return allowDenyApqType;
    }

    public void setAllowDenyApqType(String allowDenyApqType) {
        this.allowDenyApqType = allowDenyApqType;
    }

    public String getViewOnlySecurityGroup() {
        return viewOnlySecurityGroup;
    }

    public void setViewOnlySecurityGroup(String viewOnlySecurityGroup) {
        this.viewOnlySecurityGroup = viewOnlySecurityGroup;
    }
}
