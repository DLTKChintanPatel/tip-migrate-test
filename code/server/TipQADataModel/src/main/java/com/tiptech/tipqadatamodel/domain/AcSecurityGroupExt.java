// LINT_TAG A820380A4FD727802C4F34C561D8585B36CE095DA5B9D92C228B5EBEF1B26300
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
    private String allowDenyFmeType;
    private String allowDenyCmType;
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
        this.allowDenyFmeType = "D";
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

    public String getAllowDenyFmeType() {
        return allowDenyFmeType;
    }

    public void setAllowDenyFmeType(String allowDenyFmeType) {
        this.allowDenyFmeType = allowDenyFmeType;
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

    public String getAllowDenyCmType() {
        return allowDenyCmType;
    }

    public void setAllowDenyCmType(String allowDenyCmType) {
        this.allowDenyCmType = allowDenyCmType;
    }
}
