// LINT_TAG 30F44A89CCD842C35CF3769D69074F6F4CB787886C5532AF3800BE57EFF68B35
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class CaProcessRequestDTO extends CaBaseDTO{
    private String nextState;
    private String currentState;
    private String caType;
    private String locateCode;
    private Boolean enableApprovalByLocateCode;
    private Boolean isCreateApprovalGroup;
    private String groupId;
    private String caWhoResp;
    private String approvalStatus;
    private long caApprPk;
    Boolean isInternalUser;
    private Long asmntOrder;
    private String revision;
    private boolean isInsert;
    private String reassignTo;
    private String apprRejectReason;
    private String apprRejectComment;

    public String getReassignTo() {
        return reassignTo;
    }

    public void setReassignTo(String reassignTo) {
        this.reassignTo = reassignTo;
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

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public Boolean getEnableApprovalByLocateCode() {
        return enableApprovalByLocateCode;
    }

    public void setEnableApprovalByLocateCode(Boolean enableApprovalByLocateCode) {
        this.enableApprovalByLocateCode = enableApprovalByLocateCode;
    }

    public Boolean getIsCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setIsCreateApprovalGroup(Boolean isCreateApprovalGroup) {
        this.isCreateApprovalGroup = isCreateApprovalGroup;
    }

    public String getGroupId() {
        return groupId;
    }

    public void setGroupId(String groupId) {
        this.groupId = groupId;
    }

    public String getCaWhoResp() {
        return caWhoResp;
    }

    public void setCaWhoResp(String caWhoResp) {
        this.caWhoResp = caWhoResp;
    }

    public Boolean getIsInternalUser() {
        return isInternalUser;
    }

    public void setIsInternalUser(Boolean isInternalUser) {
        this.isInternalUser = isInternalUser;
    }

    public String getApprovalStatus() {
        return approvalStatus;
    }

    public void setApprovalStatus(String approvalStatus) {
        this.approvalStatus = approvalStatus;
    }

    public long getCaApprPk() {
        return caApprPk;
    }

    public void setCaApprPk(long caApprPk) {
        this.caApprPk = caApprPk;
    }

    public Long getAsmntOrder() {
        return asmntOrder;
    }

    public void setAsmntOrder(Long asmntOrder) {
        this.asmntOrder = asmntOrder;
    }

    public String getRevision() {
        return revision;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }

    public boolean isIsInsert() {
        return isInsert;
    }

    public void setIsInsert(boolean isInsert) {
        this.isInsert = isInsert;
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
        if (this.getBusinessUnit() == null) {
            String message = "CA Process request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "CaProcessRequestDTO{" + "nextState=" + nextState + ", currentState=" + currentState + ", caType=" + caType + ", locateCode=" + locateCode + ", enableApprovalByLocateCode=" + enableApprovalByLocateCode + ", isCreateApprovalGroup=" + isCreateApprovalGroup + ", groupId=" + groupId + ", caWhoResp=" + caWhoResp + ", approvalStatus=" + approvalStatus + ", caApprPk=" + caApprPk + ", isInternalUser=" + isInternalUser + ", asmntOrder=" + asmntOrder + ", revision=" + revision + ", isInsert=" + isInsert + '}';
    }
    
    
    
}
