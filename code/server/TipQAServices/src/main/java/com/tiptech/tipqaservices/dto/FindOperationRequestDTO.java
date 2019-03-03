// LINT_TAG 45155727E7D22CD6BAA820E615E1EBC1ECAD2931ED6D8009FAD19DD1943ED1CB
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
public class FindOperationRequestDTO extends BaseRequestDTO{

    private String operationCode;
    private String operationDesc;
    private String launchExternalType;
    private String reworkStep;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    private List<String> appliesTo;
    private String useFactoryToOperation;
    private String factory;
    private String filterOpcodeFindForm;
    private String workOrder;
    private Boolean onlyLBURecord;

    public FindOperationRequestDTO () {
    }

    public String getOperationCode () {
        return operationCode;
    }

    public void setOperationCode ( String operationCode ) {
        this.operationCode = operationCode;
    }

    public String getOperationDesc () {
        return operationDesc;
    }

    public void setOperationDesc ( String operationDesc ) {
        this.operationDesc = operationDesc;
    }

    public String getLaunchExternalType () {
        return launchExternalType;
    }

    public void setLaunchExternalType ( String launchExternalType ) {
        this.launchExternalType = launchExternalType;
    }

    public String getReworkStep () {
        return reworkStep;
    }

    public void setReworkStep ( String reworkStep ) {
        this.reworkStep = reworkStep;
    }

    public String getOpControlInspection () {
        return opControlInspection;
    }

    public void setOpControlInspection ( String opControlInspection ) {
        this.opControlInspection = opControlInspection;
    }

    public String getOpControlManufacturing () {
        return opControlManufacturing;
    }

    public void setOpControlManufacturing ( String opControlManufacturing ) {
        this.opControlManufacturing = opControlManufacturing;
    }

    public String getOpControlOsp () {
        return opControlOsp;
    }

    public void setOpControlOsp ( String opControlOsp ) {
        this.opControlOsp = opControlOsp;
    }

    public List<String> getAppliesTo () {
        return appliesTo;
    }

    public void setAppliesTo ( List<String> appliesTo ) {
        this.appliesTo = appliesTo;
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
    
    

}
