// LINT_TAG 3A38ED2DD3960B9E571F6F6E5BADFC329BE36E7958C62B7366728B5D1F1681F1
package com.tiptech.tipqadatamodel.dto;

public class SfeProductIdentDTO {
    private String workOrder;
    private String partNumber;
    private String serialNum;
    private String partNumberDesc;

    public SfeProductIdentDTO(String workOrder, String partNumber) {
        this.workOrder = workOrder;
        this.partNumber = partNumber;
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

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getPartNumberDesc() {
        return partNumberDesc;
    }

    public void setPartNumberDesc(String partNumberDesc) {
        this.partNumberDesc = partNumberDesc;
    }
}
