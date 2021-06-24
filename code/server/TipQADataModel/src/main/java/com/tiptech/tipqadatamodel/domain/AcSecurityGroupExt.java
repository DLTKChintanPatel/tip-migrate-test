// LINT_TAG DAD2E28C6A60DDAAB0D0E8134FDBF8CBD66BD08D5A718EBA9844258C7D920848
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
    private String allowDenyRskType;
    private String denyAppAccess;
    private String viewOnlySecurityGroup;

    private String allowShowSqlForReport;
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
        this.allowDenyRskType = "D";
        this.denyAppAccess = "F";
        this.viewOnlySecurityGroup="F";
        this.allowShowSqlForReport = "F";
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

    public String getAllowShowSqlForReport() {
        return allowShowSqlForReport;
    }

    public void setAllowShowSqlForReport(String allowShowSqlForReport) {
        this.allowShowSqlForReport = allowShowSqlForReport;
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

    public String getAllowDenyRskType() {
        return allowDenyRskType;
    }

    public void setAllowDenyRskType(String allowDenyRskType) {
        this.allowDenyRskType = allowDenyRskType;
    }

    public String getDenyAppAccess() {
        return denyAppAccess;
    }

    public void setDenyAppAccess(String denyAppAccess) {
        this.denyAppAccess = denyAppAccess;
    }
    public String getViewOnlySecurityGroup() {
        return viewOnlySecurityGroup;
    }

    public void setViewOnlySecurityGroup(String viewOnlySecurityGroup) {
        this.viewOnlySecurityGroup = viewOnlySecurityGroup;
    }
}
