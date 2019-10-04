// LINT_TAG C4ED0A35F54CE5081ECE538D9A3B818D241323A975C49F4FD93DD644A76A023E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Paul
 */
public class FindOperationRequestDTO extends BaseRequestDTO {

    private String operationCode;
    private String operationDesc;
    private String launchExternalType;
    private String reworkStep;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    private String appliesToIp;
    private String appliesToRouting;
    private String appliesToNc;
    private String appliesToSpc;
    private String useFactoryToOperation;
    private String factory;
    private String filterOpcodeFindForm;
    private String workOrder;
    private Boolean onlyLBURecord;
    private Long planNumber;
    private String commonOperation;
    private Boolean nonUniqueOpcode;
    

    public FindOperationRequestDTO() {
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public String getLaunchExternalType() {
        return launchExternalType;
    }

    public void setLaunchExternalType(String launchExternalType) {
        this.launchExternalType = launchExternalType;
    }

    public String getReworkStep() {
        return reworkStep;
    }

    public void setReworkStep(String reworkStep) {
        this.reworkStep = reworkStep;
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

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToRouting() {
        return appliesToRouting;
    }

    public void setAppliesToRouting(String appliesToRouting) {
        this.appliesToRouting = appliesToRouting;
    }

    public String getAppliesToNc() {
        return appliesToNc;
    }

    public void setAppliesToNc(String appliesToNc) {
        this.appliesToNc = appliesToNc;
    }

    public String getAppliesToSpc() {
        return appliesToSpc;
    }

    public void setAppliesToSpc(String appliesToSpc) {
        this.appliesToSpc = appliesToSpc;
    }

    public String getUseFactoryToOperation() {
        return useFactoryToOperation;
    }

    public void setUseFactoryToOperation(String useFactoryToOperation) {
        this.useFactoryToOperation = useFactoryToOperation;
    }

    public String getFactory() {
        return factory;
    }

    public void setFactory(String factory) {
        this.factory = factory;
    }

    public String getFilterOpcodeFindForm() {
        return filterOpcodeFindForm;
    }

    public void setFilterOpcodeFindForm(String filterOpcodeFindForm) {
        this.filterOpcodeFindForm = filterOpcodeFindForm;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Boolean getOnlyLBURecord() {
        return onlyLBURecord;
    }

    public void setOnlyLBURecord(Boolean onlyLBURecord) {
        this.onlyLBURecord = onlyLBURecord;
    }

    public Long getPlanNumber() {
        return planNumber; //(planNumber != null ? planNumber : 0L); DDD: Need to just pass as it is because logic is filtering out records with plancode 0 
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber; //(planNumber != null ? planNumber : 0L) DDD: Need to just pass as it is because logic is filtering out records with plancode 0
    }

    public String getCommonOperation() {
        return commonOperation;
    }

    public void setCommonOperation(String commonOperation) {
        this.commonOperation = commonOperation;
    }

    public Boolean getNonUniqueOpcode() {
        return nonUniqueOpcode;
    }

    public void setNonUniqueOpcode(Boolean nonUniqueOpcode) {
        this.nonUniqueOpcode = nonUniqueOpcode;
    }

}
