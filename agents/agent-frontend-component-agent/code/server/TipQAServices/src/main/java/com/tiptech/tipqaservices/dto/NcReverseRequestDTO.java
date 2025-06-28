// LINT_TAG 3B4CFA91E4C175B49B04E95F52DA3905C388F505494E891DE5E59483E2C3B236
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
public class NcReverseRequestDTO extends NcBaseDTO {

    private String newNcStatus;
    private String comments;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private boolean clearNcWorkflow;
    private String forceReassignTo;

    private String ncWhoResp;

    private String groupId;

    private boolean isCreateApprovalGroup;

    private String locateCode;
    Boolean isInternalUser;
    private boolean massReversing;




    public String getNewNcStatus() {
        return newNcStatus;
    }

    public void setNewNcStatus(String newNcStatus) {
        this.newNcStatus = newNcStatus;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public boolean isClearNcWorkflow() {
        return clearNcWorkflow;
    }

    public void setClearNcWorkflow(boolean clearNcWorkflow) {
        this.clearNcWorkflow = clearNcWorkflow;
    }

    public String getForceReassignTo() {
        return forceReassignTo;
    }

    public void setForceReassignTo(String forceReassignTo) {
        this.forceReassignTo = forceReassignTo;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public String getGroupId() {
        return groupId;
    }

    public void setGroupId(String groupId) {
        this.groupId = groupId;
    }

    public boolean isIsCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setCreateApprovalGroup(boolean createApprovalGroup) {
        isCreateApprovalGroup = createApprovalGroup;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public Boolean getIsInternalUser() {
        return isInternalUser;
    }

    public void setIsInternalUser(Boolean isInternalUser) {
        this.isInternalUser = isInternalUser;
    }

    public boolean isMassReversing() {
        return massReversing;
    }

    public void setMassReversing(boolean massReversing) {
        this.massReversing = massReversing;
    }
}
