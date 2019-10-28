// LINT_TAG C346CF0F2ADDA4EC58640ED7D1E9B6D7818773240CE048A6E5B3DA967887FEC7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author samiulislam
 */
public class WorkOrderSpecificRouterDTO {
    private String workOrder;
    private String partNumber;
    private String partRevision;
    private String stepOrder;
    private String stepOrderDesc;
    private String operationCode;
    private String operationDesc;
    private String partNumberAndPartRevision;

    public String getPartNumberAndPartRevision() {
        return partNumberAndPartRevision;
    }

    public void setPartNumberAndPartRevision(String partNumberAndPartRevision) {
        this.partNumberAndPartRevision = partNumberAndPartRevision;
    }
    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(String stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operaionCode) {
        this.operationCode = operaionCode;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }
    
}
