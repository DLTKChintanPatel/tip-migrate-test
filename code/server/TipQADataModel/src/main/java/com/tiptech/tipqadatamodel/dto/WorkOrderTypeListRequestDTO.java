// LINT_TAG 3892BC836724231110EBF5BEF61896A78AB24AAAB141D291831F0EBAECFCB16F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class WorkOrderTypeListRequestDTO extends BaseRequestDTO{
    private String workOrderType;
    private String workOrderTypeDesc;
    private String autoAssignSerialNumbers;
    private String suppressAutoCreateTc;

    public String getWorkOrderType() {
        return workOrderType;
    }

    public void setWorkOrderType(String workOrderType) {
        this.workOrderType = workOrderType;
    }

    public String getWorkOrderTypeDesc() {
        return workOrderTypeDesc;
    }

    public void setWorkOrderTypeDesc(String workOrderTypeDesc) {
        this.workOrderTypeDesc = workOrderTypeDesc;
    }

    public String getAutoAssignSerialNumbers() {
        return autoAssignSerialNumbers;
    }

    public void setAutoAssignSerialNumbers(String autoAssignSerialNumbers) {
        this.autoAssignSerialNumbers = autoAssignSerialNumbers;
    }

    public String getSuppressAutoCreateTc() {
        return suppressAutoCreateTc;
    }

    public void setSuppressAutoCreateTc(String suppressAutoCreateTc) {
        this.suppressAutoCreateTc = suppressAutoCreateTc;
    }
}
