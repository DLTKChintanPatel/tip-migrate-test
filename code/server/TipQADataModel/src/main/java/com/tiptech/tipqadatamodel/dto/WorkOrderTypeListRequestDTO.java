// LINT_TAG 3619505E2ECB58C54F22FABE1F74CB983B042C4865DEFF4C6786D7C9366EC22D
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
