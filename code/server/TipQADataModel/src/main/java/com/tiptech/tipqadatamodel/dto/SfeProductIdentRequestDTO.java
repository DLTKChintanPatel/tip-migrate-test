// LINT_TAG 10992EA3E4730B81710196A8C1774E66B7320A7F4E411B7231D591691C808741
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SfeProductIdentRequestDTO extends BaseRequestDTO {
    private String workOrder;
    private String partNumber;
    private String barcodeLabelOption;
    private String labelOption;
    private List<String> serialNumbers;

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

    public String getBarcodeLabelOption() {
        return barcodeLabelOption;
    }

    public void setBarcodeLabelOption(String barcodeLabelOption) {
        this.barcodeLabelOption = barcodeLabelOption;
    }

    public String getLabelOption() {
        return labelOption;
    }

    public void setLabelOption(String labelOption) {
        this.labelOption = labelOption;
    }

    public List<String> getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(List<String> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }
}
