// LINT_TAG 837D7054D68B4EBCCE320C9C9A8A63036AFC46F7F83882F1EAB62117EEB66A5A
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

public class ChProcessListResultDTO {

    private String chnumber;
    private String chStatus;
    private Date dateCreate;
    private BigDecimal chLotQty;
    private String partNumber;
    private String customerNumber;
    private String businessUnit;

    public ChProcessListResultDTO() {
    }

    public String getChnumber() {
        return chnumber;
    }

    public void setChnumber(String chnumber) {
        this.chnumber = chnumber;
    }

    public String getChStatus() {
        return chStatus;
    }

    public void setChStatus(String chStatus) {
        this.chStatus = chStatus;
    }

    public Date getDateCreate() {
        return dateCreate;
    }

    public void setDateCreate(Date dateCreate) {
        this.dateCreate = dateCreate;
    }

    public BigDecimal getChLotQty() {
        return chLotQty;
    }

    public void setChLotQty(BigDecimal chLotQty) {
        this.chLotQty = chLotQty;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
