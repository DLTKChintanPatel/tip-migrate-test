// LINT_TAG 441F562E295813782368352B313A477599D8DBA981BFC6BA036CB09889DDCE12
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
public class NcProcessToNextStatusRequestDTO extends NcBaseDTO{
    private String nextState;
    private String currentState;
    private boolean isCreateApprovalGroup;
    private String locateCode;
    private boolean enableApprovalByLocateCode;
    private String groupId;
    private String approvalStatus;
    private Long asmntOrder;
    private String ncType;
    private String ncWhoResp;
    private long ncApprPk;
    Boolean isInternalUser;
    private String revision;
    private String markNoNaAppr;
    private boolean userAcceptedAllWarnings;
    private String apprGroup;
    private boolean fromInterface;
    private boolean autoClose;
    private boolean massProcessing;
    private boolean whoRespChangedFromMassReassModal;
    private String actionHistText;
    private boolean onlyValidating;
    private boolean alreadyCheckedPopupData;
    private String apprRejectReason;
    private String apprRejectComment;

    public String getApprGroup() {
        return apprGroup;
    }

    public void setApprGroup(String apprGroup) {
        this.apprGroup = apprGroup;
    }

    public String getNextState() {
        return nextState;
    }

    public void setNextState(String nextState) {
        this.nextState = nextState;
    }

    public String getCurrentState() {
        return currentState;
    }

    public void setCurrentState(String currentState) {
        this.currentState = currentState;
    }

    public boolean isIsCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setIsCreateApprovalGroup(boolean isCreateApprovalGroup) {
        this.isCreateApprovalGroup = isCreateApprovalGroup;
    }

    public boolean isEnableApprovalByLocateCode() {
        return enableApprovalByLocateCode;
    }

    public void setEnableApprovalByLocateCode(boolean enableApprovalByLocateCode) {
        this.enableApprovalByLocateCode = enableApprovalByLocateCode;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public  void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public String getGroupId() {
        return groupId;
    }

    public void setGroupId(String groupId) {
        this.groupId = groupId;
    }

    public String getApprovalStatus() {
        return approvalStatus;
    }

    public void setApprovalStatus(String approvalStatus) {
        this.approvalStatus = approvalStatus;
    }

    public Long getAsmntOrder() {
        return asmntOrder;
    }

    public void setAsmntOrder(Long asmntOrder) {
        this.asmntOrder = asmntOrder;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public long getNcApprPk() {
        return ncApprPk;
    }

    public void setNcApprPk(long ncApprPk) {
        this.ncApprPk = ncApprPk;
    }

    public Boolean getIsInternalUser() {
        return isInternalUser;
    }

    public void setIsInternalUser(Boolean isInternalUser) {
        this.isInternalUser = isInternalUser;
    }

    public String getRevision() {
        return revision;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }

    public void setMarkNoNaAppr(String markNoNaAppr) {
        this.markNoNaAppr = markNoNaAppr;
    }

    public String getMarkNoNaAppr() {
        return markNoNaAppr;
    }

    public boolean getUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public boolean isFromInterface() {
        return fromInterface;
    }

    public void setFromInterface(boolean fromInterface) {
        this.fromInterface = fromInterface;
    }

    public boolean isAutoClose() {
        return autoClose;
    }

    public void setAutoClose(boolean autoClose) {
        this.autoClose = autoClose;
    }

    public boolean isMassProcessing() {
        return massProcessing;
    }

    public void setMassProcessing(boolean massProcessing) {
        this.massProcessing = massProcessing;
    }

    public boolean isWhoRespChangedFromMassReassModal() {
        return whoRespChangedFromMassReassModal;
    }

    public void setWhoRespChangedFromMassReassModal(boolean whoRespChangedFromMassReassModal) {
        this.whoRespChangedFromMassReassModal = whoRespChangedFromMassReassModal;
    }

    public String getActionHistText() {
        return actionHistText;
    }

    public void setActionHistText(String actionHistText) {
        this.actionHistText = actionHistText;
    }

    public boolean isOnlyValidating() {
        return onlyValidating;
    }

    public void setOnlyValidating(boolean onlyValidating) {
        this.onlyValidating = onlyValidating;
    }

    public boolean isAlreadyCheckedPopupData() {
        return alreadyCheckedPopupData;
    }

    public void setAlreadyCheckedPopupData(boolean alreadyCheckedPopupData) {
        this.alreadyCheckedPopupData = alreadyCheckedPopupData;
    }

    public String getApprRejectReason() {
        return apprRejectReason;
    }

    public void setApprRejectReason(String apprRejectReason) {
        this.apprRejectReason = apprRejectReason;
    }

    public String getApprRejectComment() {
        return apprRejectComment;
    }

    public void setApprRejectComment(String apprRejectComment) {
        this.apprRejectComment = apprRejectComment;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getNcsn() == 0 || isNull(this.getNcsn())) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nLogin ID : " + getLoginId()
                    + ":\nNC SN : " + getNcsn();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "NcProcessToNextStatusRequestDTO{" + "nextState=" + nextState + ", currentState=" + currentState + ", isCreateApprovalGroup=" + isCreateApprovalGroup + ", locateCode=" + locateCode + ", enableApprovalByLocateCode=" + enableApprovalByLocateCode + ", groupId=" + groupId + ", approvalStatus=" + approvalStatus + ", asmntOrder=" + asmntOrder + ", ncType=" + ncType + ", ncWhoResp=" + ncWhoResp + ", ncApprPk=" + ncApprPk + ", isInternalUser=" + isInternalUser + ", revision=" + revision + ", markNoNaAppr=" + markNoNaAppr + ", userAcceptedAllWarnings=" + userAcceptedAllWarnings + ", apprRejectReason=" + apprRejectReason + ", apprRejectComment=" + apprRejectComment + '}';
    }
   
}
