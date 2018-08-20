/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author Dhaivat
 */
public class OpenWOWaitingOperationRoutingRecordResponseDTO {
    private String workOrder;
    private String partNumber;
    private Long routeRev;
    private long stepOrder;
    private String stepOrderDesc;
    private long stepOrderSub;
    private String businessUnit;
    private String operationCode;
    private String launchExternalType;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    private String reworkStep;
    private String selected;
    private String updated;
    private long opcodeRevision;

    public OpenWOWaitingOperationRoutingRecordResponseDTO() {
    }
    
    public OpenWOWaitingOperationRoutingRecordResponseDTO(Object[] element) {
        this.workOrder = (String) element[0];
        this.partNumber = (String) element[1];
        this.routeRev = (element[2] != null)?((BigDecimal)element[2]).longValueExact() : 0;
        this.stepOrder = (element[3] != null)?((BigDecimal)element[3]).longValueExact() : 0;
        this.stepOrderDesc = (String)element[4];
        this.stepOrderSub  = (element[5] != null)?((BigDecimal)element[5]).longValueExact() : 0;
        this.businessUnit  = (String)element[6];
        this.operationCode = (String)element[7];
        this.launchExternalType = (String)element[8];
        this.opControlInspection = (String)element[9];
        this.opControlManufacturing = (String)element[10];
        this.opControlOsp = (String)element[11];
        this.reworkStep = (String)element[12];
        this.selected = (String)element[13];
        this.updated = (String)element[14];
        this.opcodeRevision = (element[15] != null)?((BigDecimal)element[15]).longValueExact() : 0;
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

    public Long getRouteRev() {
        return routeRev;
    }

    public void setRouteRev(Long routeRev) {
        this.routeRev = routeRev;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getLaunchExternalType() {
        return launchExternalType;
    }

    public void setLaunchExternalType(String launchExternalType) {
        this.launchExternalType = launchExternalType;
    }

    public String getOpControlInspection() {
        return opControlInspection;
    }

    public void setOpControlInspection(String opControlInspection) {
        this.opControlInspection = opControlInspection;
    }

    public String getOpControlManufacturing() {
        return opControlManufacturing;
    }

    public void setOpControlManufacturing(String opControlManufacturing) {
        this.opControlManufacturing = opControlManufacturing;
    }

    public String getOpControlOsp() {
        return opControlOsp;
    }

    public void setOpControlOsp(String opControlOsp) {
        this.opControlOsp = opControlOsp;
    }

    public String getReworkStep() {
        return reworkStep;
    }

    public void setReworkStep(String reworkStep) {
        this.reworkStep = reworkStep;
    }

    public String getSelected() {
        return selected;
    }

    public void setSelected(String selected) {
        this.selected = selected;
    }

    public String getUpdated() {
        return updated;
    }

    public void setUpdated(String updated) {
        this.updated = updated;
    }

    public long getOpcodeRevision() {
        return opcodeRevision;
    }

    public void setOpcodeRevision(long opcodeRevision) {
        this.opcodeRevision = opcodeRevision;
    }
    
    
}
