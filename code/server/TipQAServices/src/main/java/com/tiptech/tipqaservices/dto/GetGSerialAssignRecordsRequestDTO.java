// LINT_TAG F644E2D36C3F95AA06DC6CA12FA4A15D298C182816511815836C0AFC46A9D66A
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
public class GetGSerialAssignRecordsRequestDTO {
    private String workOrder;
    private String businessUnit;
    private String operation;
    private Long stepOrder;
    private Long subStepOrder;
    private String controlMfg;
    private String startingSerial;
    private String endingSerial;
    private String partNumber;
    private Long minStepSn;

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(Long subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public String getControlMfg() {
        return controlMfg;
    }

    public void setControlMfg(String controlMfg) {
        this.controlMfg = controlMfg;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getStartingSerial() {
        return startingSerial;
    }

    public void setStartingSerial(String startingSerial) {
        this.startingSerial = startingSerial;
    }

    public String getEndingSerial() {
        return endingSerial;
    }

    public void setEndingSerial(String endingSerial) {
        this.endingSerial = endingSerial;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public Long getMinStepSn() {
        return minStepSn;
    }

    public void setMinStepSn(Long minStepSn) {
        this.minStepSn = minStepSn;
    }
}
