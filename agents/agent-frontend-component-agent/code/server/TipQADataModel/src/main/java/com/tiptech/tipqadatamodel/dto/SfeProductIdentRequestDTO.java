// LINT_TAG C8E2DAB4872D0A59D40196DF78F48204DE970E7CEE20750BA7F63AB821100B2
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SfeProductIdentRequestDTO extends BaseRequestDTO {
    private String workOrder;
    private String partNumber;
    private String barcodeLabelOption;
    private String labelOption;
    private List<String> serialNumbers;
    private String pdfType;

    public String getPdfType() {
        return pdfType;
    }

    public void setPdfType(String pdfType) {
        this.pdfType = pdfType;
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
