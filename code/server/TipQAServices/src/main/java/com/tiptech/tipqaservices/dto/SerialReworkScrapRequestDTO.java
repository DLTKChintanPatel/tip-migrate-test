package com.tiptech.tipqaservices.dto;

public class SerialReworkScrapRequestDTO {
    private String serialNum;
    private String partNumber;
    private String operation;
    private String businessUnit;
    private Long stepOrder;
    private Long subStepOrder;

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialnum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
}
