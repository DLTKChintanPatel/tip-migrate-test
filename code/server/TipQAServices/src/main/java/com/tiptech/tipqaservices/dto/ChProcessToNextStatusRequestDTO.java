// LINT_TAG ADDFA84B20F39D51013BD565AB448A64E64FEC43B3F24F270BAA2B1281A92826
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class ChProcessToNextStatusRequestDTO extends ChBaseDTO {
    
    private String nextState;
    private String currentState;
    private boolean isCreateApprovalGroup;
    private String groupId;
    private String approvalStatus;
    private Long asmntOrder;
    private String chWhoResp;
    private long chApprPk;
    Boolean isInternalUser;
    private String revision;
    private String markNoNaAppr;
    private boolean userAcceptedAllWarnings;
    private String apprGroup;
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

    public String getChWhoResp() {
        return chWhoResp;
    }

    public void setChWhoResp(String chWhoResp) {
        this.chWhoResp = chWhoResp;
    }

    public long getChApprPk() {
        return chApprPk;
    }

    public void setChApprPk(long chApprPk) {
        this.chApprPk = chApprPk;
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

    public String getMarkNoNaAppr() {
        return markNoNaAppr;
    }

    public void setMarkNoNaAppr(String markNoNaAppr) {
        this.markNoNaAppr = markNoNaAppr;
    }

    public boolean isUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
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

}
