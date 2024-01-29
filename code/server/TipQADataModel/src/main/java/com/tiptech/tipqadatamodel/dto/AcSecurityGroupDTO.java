// LINT_TAG B8B6ECE95DF8F1255F337B2B6317298092CEE576B53683F81B7626844C3D5B47
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.io.Serializable;

/**
 *
 * @author Paul
 */
public class AcSecurityGroupDTO implements Serializable {

    private long acSecurityGroupPk;
    private String securityGroup;
    private String securityDesc;
    private String businessUnit;
    private String itarAllowFindPartForm;
    private String itarAllowFindProcessForm;
    private String allowDashboardConfig;
    private String allowProprietaryAttachments;
    private String allowDenyCaType;
    private String allowDenyChType;
    private String allowDenyDmType;
    private String allowDenyNcType;
    private String allowDenyAmType;
    private String allowDenySprType;
    private String allowEnterpriseIdChange;
    private String allowToReprintSerialnum;
    private String enablePartControl;
    private String allowPartHoldRelease;
    private String allowCombAccessToTooltypes;
    @JsonProperty("RStatus")
    private String RStatus;
    private String allowWoCloseVerification;
    private String allowAmUseCriteriaStatus;
    private String allowGtUseCriteriaStatus;
    private String allowIpUseCriteriaStatus;
    private String allowRiUseCriteriaStatus;
    private String allowViewArchive;
    private String allowQueryLbuCodeMaint;
    private String allowModifyAltOperation;
    private String limitUserToCurrOp;

    // from the EXT class
    private String performSkillOverride;
    private String allowAccessSupplierAudit;
    private String allowAcAuditTrail;
    private String allowAcLabelPrint;
    private String allowFreeformToUser;
    private String allowDenyApqType;
    private String allowDenyFmeType;
    private String allowDenyRskType;
    private String denyAppAccess;
    private String viewOnlySecurityGroup;
    private String allowShowSqlForReport;
    private String allowDenyCmType;

    public AcSecurityGroupDTO() {
    }

    public long getAcSecurityGroupPk() {
        return acSecurityGroupPk;
    }

    public void setAcSecurityGroupPk(long acSecurityGroupPk) {
        this.acSecurityGroupPk = acSecurityGroupPk;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public String getSecurityDesc() {
        return securityDesc;
    }

    public void setSecurityDesc(String securityDesc) {
        this.securityDesc = securityDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getItarAllowFindPartForm() {
        return itarAllowFindPartForm;
    }

    public void setItarAllowFindPartForm(String itarAllowFindPartForm) {
        this.itarAllowFindPartForm = itarAllowFindPartForm;
    }

    public String getItarAllowFindProcessForm() {
        return itarAllowFindProcessForm;
    }

    public void setItarAllowFindProcessForm(String itarAllowFindProcessForm) {
        this.itarAllowFindProcessForm = itarAllowFindProcessForm;
    }

    public String getAllowDashboardConfig() {
        return allowDashboardConfig;
    }

    public void setAllowDashboardConfig(String allowDashboardConfig) {
        this.allowDashboardConfig = allowDashboardConfig;
    }

    public String getAllowProprietaryAttachments() {
        return allowProprietaryAttachments;
    }

    public void setAllowProprietaryAttachments(String allowProprietaryAttachments) {
        this.allowProprietaryAttachments = allowProprietaryAttachments;
    }

    public String getAllowDenyCaType() {
        return allowDenyCaType;
    }

    public void setAllowDenyCaType(String allowDenyCaType) {
        this.allowDenyCaType = allowDenyCaType;
    }

    public String getAllowDenyChType() {
        return allowDenyChType;
    }

    public void setAllowDenyChType(String allowDenyChType) {
        this.allowDenyChType = allowDenyChType;
    }

    public String getAllowDenyDmType() {
        return allowDenyDmType;
    }

    public void setAllowDenyDmType(String allowDenyDmType) {
        this.allowDenyDmType = allowDenyDmType;
    }

    public String getAllowDenyNcType() {
        return allowDenyNcType;
    }

    public void setAllowDenyNcType(String allowDenyNcType) {
        this.allowDenyNcType = allowDenyNcType;
    }

    public String getAllowDenyAmType() {
        return allowDenyAmType;
    }

    public void setAllowDenyAmType(String allowDenyAmType) {
        this.allowDenyAmType = allowDenyAmType;
    }

    public String getAllowDenySprType() {
        return allowDenySprType;
    }

    public void setAllowDenySprType(String allowDenySprType) {
        this.allowDenySprType = allowDenySprType;
    }

    public String getAllowEnterpriseIdChange() {
        return allowEnterpriseIdChange;
    }

    public void setAllowEnterpriseIdChange(String allowEnterpriseIdChange) {
        this.allowEnterpriseIdChange = allowEnterpriseIdChange;
    }

    public String getAllowToReprintSerialnum() {
        return allowToReprintSerialnum;
    }

    public void setAllowToReprintSerialnum(String allowToReprintSerialnum) {
        this.allowToReprintSerialnum = allowToReprintSerialnum;
    }

    public String getEnablePartControl() {
        return enablePartControl;
    }

    public void setEnablePartControl(String enablePartControl) {
        this.enablePartControl = enablePartControl;
    }

    public String getAllowPartHoldRelease() {
        return allowPartHoldRelease;
    }

    public void setAllowPartHoldRelease(String allowPartHoldRelease) {
        this.allowPartHoldRelease = allowPartHoldRelease;
    }

    public String getAllowCombAccessToTooltypes() {
        return allowCombAccessToTooltypes;
    }

    public void setAllowCombAccessToTooltypes(String allowCombAccessToTooltypes) {
        this.allowCombAccessToTooltypes = allowCombAccessToTooltypes;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getAllowWoCloseVerification() {
        return allowWoCloseVerification;
    }

    public void setAllowWoCloseVerification(String allowWoCloseVerification) {
        this.allowWoCloseVerification = allowWoCloseVerification;
    }

    public String getAllowAmUseCriteriaStatus() {
        return allowAmUseCriteriaStatus;
    }

    public void setAllowAmUseCriteriaStatus(String allowAmUseCriteriaStatus) {
        this.allowAmUseCriteriaStatus = allowAmUseCriteriaStatus;
    }

    public String getAllowGtUseCriteriaStatus() {
        return allowGtUseCriteriaStatus;
    }

    public void setAllowGtUseCriteriaStatus(String allowGtUseCriteriaStatus) {
        this.allowGtUseCriteriaStatus = allowGtUseCriteriaStatus;
    }

    public String getAllowIpUseCriteriaStatus() {
        return allowIpUseCriteriaStatus;
    }

    public void setAllowIpUseCriteriaStatus(String allowIpUseCriteriaStatus) {
        this.allowIpUseCriteriaStatus = allowIpUseCriteriaStatus;
    }

    public String getAllowRiUseCriteriaStatus() {
        return allowRiUseCriteriaStatus;
    }

    public void setAllowRiUseCriteriaStatus(String allowRiUseCriteriaStatus) {
        this.allowRiUseCriteriaStatus = allowRiUseCriteriaStatus;
    }

    public String getAllowViewArchive() {
        return allowViewArchive;
    }

    public void setAllowViewArchive(String allowViewArchive) {
        this.allowViewArchive = allowViewArchive;
    }

    public String getAllowQueryLbuCodeMaint() {
        return allowQueryLbuCodeMaint;
    }

    public void setAllowQueryLbuCodeMaint(String allowQueryLbuCodeMaint) {
        this.allowQueryLbuCodeMaint = allowQueryLbuCodeMaint;
    }

    public String getAllowModifyAltOperation() {
        return allowModifyAltOperation;
    }

    public void setAllowModifyAltOperation(String allowModifyAltOperation) {
        this.allowModifyAltOperation = allowModifyAltOperation;
    }

    public String getLimitUserToCurrOp() {
        return limitUserToCurrOp;
    }

    public void setLimitUserToCurrOp(String limitUserToCurrOp) {
        this.limitUserToCurrOp = limitUserToCurrOp;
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

    public String getAllowDenyApqType() {
        return allowDenyApqType;
    }

    public void setAllowDenyApqType(String allowDenyApqType) {
        this.allowDenyApqType = allowDenyApqType;
    }

    public String getAllowDenyFmeType() {
        return allowDenyFmeType;
    }

    public void setAllowDenyFmeType(String allowDenyFmeType) {
        this.allowDenyFmeType = allowDenyFmeType;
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

    public String getAllowShowSqlForReport() {
        return allowShowSqlForReport;
    }

    public void setAllowShowSqlForReport(String allowShowSqlForReport) {
        this.allowShowSqlForReport = allowShowSqlForReport;
    }

    public String getAllowDenyCmType() {
        return allowDenyCmType;
    }

    public void setAllowDenyCmType(String allowDenyCmType) {
        this.allowDenyCmType = allowDenyCmType;
    }
}
