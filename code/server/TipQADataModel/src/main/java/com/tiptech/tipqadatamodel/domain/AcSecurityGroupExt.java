// LINT_TAG A2358756D2D2F8472F94009455BE4AC501FB9B0D82C387179091223E9402B257
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Paul
 */
@Entity
@Table(name = "AC_SECURITY_GROUP_EXT")
public class AcSecurityGroupExt {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "AC_SECURITY_GROUP_PK")
    private long acSecurityGroupPk;
    @Column(name = "PERFORM_SKILL_OVERRIDE", nullable = false, length = 1)
    private String performSkillOverride;
    @Column(name = "ALLOW_ACCESS_SUPPLIER_AUDIT", nullable = false, length = 1)
    private String allowAccessSupplierAudit;
    @Column(name = "ALLOW_ACCESS_AUDIT_TRAIL", nullable = false, length = 1)
    private String allowAcAuditTrail;
    @Column(name = "ALLOW_ACCESS_LABEL_PRINT", nullable = false, length = 1)
    private String allowAcLabelPrint;
    @Column(name = "ALW_USR_USE_FREEFORM_DATASET", nullable = false, length = 1)
    private String allowFreeformToUser;
    @Column(name = "ALLOW_DENY_APQ_TYPE", nullable = false, length = 1)
    private String allowDenyApqType;
    @Column(name = "ALLOW_DENY_RSK_TYPE", nullable = false, length = 1)
    private String allowDenyRskType;
    @Column(name = "ALLOW_DENY_FME_TYPE", nullable = false, length = 1)
    private String allowDenyFmeType;
    @Column(name = "ALLOW_DENY_CM_TYPE", nullable = false, length = 1)
    private String allowDenyCmType;
    @Column(name = "DENY_APP_ACCESS", nullable = false, length = 1)
    private String denyAppAccess;
    @Column(name = "VIEW_ONLY_SECURITY_GROUP", nullable = false, length = 1)
    private String viewOnlySecurityGroup;

    @Column(name = "ALLOW_SHOW_SQL_FOR_REPORT", nullable = false, length = 1)
    private String allowShowSqlForReport;
    // one-to-one
    @JsonIgnore
    @Transient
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
        this.allowDenyCmType = "D";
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