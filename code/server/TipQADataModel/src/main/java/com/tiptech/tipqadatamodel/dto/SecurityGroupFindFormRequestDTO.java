// LINT_TAG AB1762E6335E269050D2A1245257874454D8589BA50AE975365284478BDFA015
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.util.StringHelper;


public class SecurityGroupFindFormRequestDTO {
    
    private String securityGroup;
    private String securityDesc;
    private String businessUnit;
    private String approvalGroup;
    private String toolType;
    private String stockRoom;
    private String loginId;
    private String itarAllowFindPartForm;
    private String itarAllowFindProcessForm;
    private String allowDashboardConfig;
    private String allowProprietaryAttachments;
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
    private String allowFreeformToUser;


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

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getToolType() {
        return toolType;
    }

    public void setToolType(String toolType) {
        this.toolType = toolType;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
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

    public String getAllowFreeformToUser() {
        return allowFreeformToUser;
    }

    public void setAllowFreeformToUser(String allowFreeformToUser) {
        this.allowFreeformToUser = allowFreeformToUser;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (StringHelper.isNullorEmpty(this.getBusinessUnit())) {
            String message = "Security Group request expects a value for the following : \nReceived the values"
                    + ":\nBusinessUnit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
