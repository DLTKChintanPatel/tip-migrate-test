// LINT_TAG B02611CC5049BCF020BF5E051A47D31CE6A2869FAE7A069E9323686FED79EE28
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class TcFilterRequestDTO {
    
    private String businessUnit;
    private String ulLotCode;
    private String ulSerialNumber;
    private String ulHeatCode;
    private String ulDateCode;
    private String workOrder;
    private String ulReceiverNumber;
    private String ulTraceCode;
    private Long stepOrder;
    private String ulPartNumber;
    private boolean excludeCompletedConfigurations;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getUlLotCode() {
        return ulLotCode;
    }

    public void setUlLotCode(String ulLotCode) {
        this.ulLotCode = ulLotCode;
    }

    public String getUlSerialNumber() {
        return ulSerialNumber;
    }

    public void setUlSerialNumber(String ulSerialNumber) {
        this.ulSerialNumber = ulSerialNumber;
    }

    public String getUlHeatCode() {
        return ulHeatCode;
    }

    public void setUlHeatCode(String ulHeatCode) {
        this.ulHeatCode = ulHeatCode;
    }

    public String getUlDateCode() {
        return ulDateCode;
    }

    public void setUlDateCode(String ulDateCode) {
        this.ulDateCode = ulDateCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getUlReceiverNumber() {
        return ulReceiverNumber;
    }

    public void setUlReceiverNumber(String ulReceiverNumber) {
        this.ulReceiverNumber = ulReceiverNumber;
    }

    public String getUlTraceCode() {
        return ulTraceCode;
    }

    public void setUlTraceCode(String ulTraceCode) {
        this.ulTraceCode = ulTraceCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public boolean isExcludeCompletedConfigurations() {
        return excludeCompletedConfigurations;
    }

    public void setExcludeCompletedConfigurations(boolean excludeCompletedConfigurations) {
        this.excludeCompletedConfigurations = excludeCompletedConfigurations;
    }

    public boolean validate() throws Exception {
        if(businessUnit == null) {
       
            StringBuilder message = new StringBuilder(500);
            message.append("businessUnit is null");
            throw new IllegalArgumentException(message.toString());
        }

        return true;
    }

}
