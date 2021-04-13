// LINT_TAG 86D18A25AA68378FA30630E69CE2D8F6EA73FBE083CA797521D8EF31BF4C96EB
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
}
