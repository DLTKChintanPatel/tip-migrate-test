// LINT_TAG D3746182744965DC22557406E7419A10912CD5959B50D54E9F13736021C7A781
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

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
    private String appliesToTc;
    private String appliesToMfg;
    private String useFactoryToOperation;
    private String factory;
    private String filterOpcodeFindForm;
    private String workOrder;
    private Boolean onlyLBURecord;
    private Long planNumber;
    private String commonOperation;
    private Boolean nonUniqueOpcode;
    private String allowGrpOpCompletion;
    private List<String> launchExternalTypeList;
    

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

    public String getAppliesToTc() {
        return appliesToTc;
    }

    public void setAppliesToTc(String appliesToTc) {
        this.appliesToTc = appliesToTc;
    }

    public String getAppliesToMfg() {
        return appliesToMfg;
    }

    public void setAppliesToMfg(String appliesToMfg) {
        this.appliesToMfg = appliesToMfg;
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
        return this.planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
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

    public String getAllowGrpOpCompletion() {
        return allowGrpOpCompletion;
    }

    public void setAllowGrpOpCompletion(String allowGrpOpCompletion) {
        this.allowGrpOpCompletion = allowGrpOpCompletion;
    }

    public List<String> getLaunchExternalTypeList() {
        return launchExternalTypeList;
    }

    public void setLaunchExternalTypeList(List<String> launchExternalTypeList) {
        this.launchExternalTypeList = launchExternalTypeList;
    }
}
