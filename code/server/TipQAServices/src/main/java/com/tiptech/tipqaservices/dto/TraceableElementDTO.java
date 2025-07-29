// LINT_TAG A792418E7340E868CCA4B2185FDE2F30CAE68B03F8B57A741DF48938C926DBE9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.math.BigDecimal;

/**
 *
 * @author lgh
 */
public class TraceableElementDTO {
    private String businessUnit;
    private long transactSn;
    private String serialNumber;
    private String dateCode;
    private String heatCode;
    private String lotCode;
    private String traceCode;
    private BigDecimal quantity;
    private long modLinkTransactSn;
    private String modLinkFrom;
    private String receiverNum; 
    @JsonProperty("isSerialNumberTraceable")
    private boolean isSerialNumberTraceable;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getTransactSn() {
        return transactSn;
    }

    public void setTransactSn(long transactSn) {
        this.transactSn = transactSn;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public long getModLinkTransactSn() {
        return modLinkTransactSn;
    }

    public void setModLinkTransactSn(long modLinkTransactSn) {
        this.modLinkTransactSn = modLinkTransactSn;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }
    
    public boolean isSerialNumberTraceable() {
        return isSerialNumberTraceable;
    }

    public void setSerialNumberTraceable(boolean serialNumberTraceable) {
        isSerialNumberTraceable = serialNumberTraceable;
    }
}
