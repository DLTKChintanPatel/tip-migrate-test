/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author CSD5597
 */
public class WorkOrderTravelerDetailReportDTO {

    private String workorder;
    private String stepOrderDesc;
    private String operationCode;
    private String operationStaus;
    private String whoModified;
    private String operationDesc;
    private BigDecimal stepOrder;

    public WorkOrderTravelerDetailReportDTO(Object[] element) {
        this.stepOrder = (BigDecimal) element[0];
        this.stepOrderDesc = (String) element[1];
        this.operationCode = (String) element[2];
        this.operationStaus = (String) element[3];
        this.whoModified = (String) element[4];
        this.operationDesc = (String) element[5];

    }

    public String getWorkorder() {
        return workorder;
    }

    public void setWorkorder(String workorder) {
        this.workorder = workorder;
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

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getOperationStaus() {
        return operationStaus;
    }

    public void setOperationStaus(String operationStaus) {
        this.operationStaus = operationStaus;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public BigDecimal getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(BigDecimal stepOrder) {
        this.stepOrder = stepOrder;
    }

}
