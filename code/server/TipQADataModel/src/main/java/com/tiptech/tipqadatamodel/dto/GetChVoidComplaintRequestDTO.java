// LINT_TAG 3B66042093F0697B9867260843C8D1657940BD8B7280218C8FC0E7D425214CB1
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import java.util.List;

public class GetChVoidComplaintRequestDTO extends BaseRequestDTO {

    private String chnumber;
    private String sourceCode;
    private String customerNumber;
    private String customerType;
    private String partNumber;
    private String productModelNum;
    private String lotNumber;
    private String serialNum;
    private Date chDateAwareFrom;
    private Date chDateAwareTo;
    private Date dateOfIncidentFrom;
    private Date dateOfIncidentTo;
    private List<String> selectedStatus;

    public String getChnumber() {
        return chnumber;
    }

    public void setChnumber(String chnumber) {
        this.chnumber = chnumber;
    }

    public String getSourceCode() {
        return sourceCode;
    }

    public void setSourceCode(String sourceCode) {
        this.sourceCode = sourceCode;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getCustomerType() {
        return customerType;
    }

    public void setCustomerType(String customerType) {
        this.customerType = customerType;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getProductModelNum() {
        return productModelNum;
    }

    public void setProductModelNum(String productModelNum) {
        this.productModelNum = productModelNum;
    }

    public String getLotNumber() {
        return lotNumber;
    }

    public void setLotNumber(String lotNumber) {
        this.lotNumber = lotNumber;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public Date getChDateAwareFrom() {
        return chDateAwareFrom;
    }

    public void setChDateAwareFrom(Date chDateAwareFrom) {
        this.chDateAwareFrom = chDateAwareFrom;
    }

    public Date getChDateAwareTo() {
        return chDateAwareTo;
    }

    public void setChDateAwareTo(Date chDateAwareTo) {
        this.chDateAwareTo = chDateAwareTo;
    }

    public Date getDateOfIncidentFrom() {
        return dateOfIncidentFrom;
    }

    public void setDateOfIncidentFrom(Date dateOfIncidentFrom) {
        this.dateOfIncidentFrom = dateOfIncidentFrom;
    }

    public Date getDateOfIncidentTo() {
        return dateOfIncidentTo;
    }

    public void setDateOfIncidentTo(Date dateOfIncidentTo) {
        this.dateOfIncidentTo = dateOfIncidentTo;
    }

    public List<String> getSelectedStatus() {
        return selectedStatus;
    }

    public void setSelectedStatus(List<String> selectedStatus) {
        this.selectedStatus = selectedStatus;
    }
}
