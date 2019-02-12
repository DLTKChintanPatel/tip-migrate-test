// LINT_TAG B34E43384DB20B86DDB1F9CFB50EE30D8342ABB930212DF7A7AEBF1FF17C96EE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author lgh
 */
public class NcSerialCreateDTO {

    private long ncsn;
    private String ncLetter;
    private String businessUnit;
    private long ncTransactSn;
    private BigDecimal quantity;
    private String serialNumber;
    private long lineNumber;
    private String lotCode;

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getNcTransactSn() {
        return ncTransactSn;
    }

    public void setNcTransactSn(long ncTransactSN) {
        this.ncTransactSn = ncTransactSN;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "NC Serial Create request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "NcSerialCreateDTO{" + "ncsn=" + ncsn + ", ncLetter=" + ncLetter + ", businessUnit=" + businessUnit + ", ncTransactSn=" + ncTransactSn + ", quantity=" + quantity + ", serialNumber=" + serialNumber + ", lineNumber=" + lineNumber + ", lotCode=" + lotCode + '}';
    }

}
