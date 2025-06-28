package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;

import java.util.List;

public class SfeBatchDataLabel {
    private String businessUnit;
    private String labelHeader;
    private String workOrder;
    private String groupNumber;
    private long step;
    private long subStep;
    private String operationCode;
    private String batchNumber;
    private List<LabelValuePairDTO> fieldLabelAndValueList;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLabelHeader() {
        return labelHeader;
    }

    public void setLabelHeader(String labelHeader) {
        this.labelHeader = labelHeader;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getGroupNumber() {
        return groupNumber;
    }

    public void setGroupNumber(String groupNumber) {
        this.groupNumber = groupNumber;
    }

    public long getStep() {
        return step;
    }

    public void setStep(long step) {
        this.step = step;
    }

    public long getSubStep() {
        return subStep;
    }

    public void setSubStep(long subStep) {
        this.subStep = subStep;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public List<LabelValuePairDTO> getFieldLabelAndValueList() {
        return fieldLabelAndValueList;
    }

    public void setFieldLabelAndValueList(List<LabelValuePairDTO> fieldLabelAndValueList) {
        this.fieldLabelAndValueList = fieldLabelAndValueList;
    }
}
