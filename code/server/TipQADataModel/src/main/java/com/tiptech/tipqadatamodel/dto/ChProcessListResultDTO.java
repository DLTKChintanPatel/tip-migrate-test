// LINT_TAG 153B40430271AF54C0122299595B915CC75D63DD56A4C42C43BA398A7B139FD1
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
