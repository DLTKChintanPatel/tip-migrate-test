/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author rjw
 */
public class SerialNumberDTO {
    // SnTransCurr
    private String serialnum;
    private String partNumber;
    private String storedUid;
    private String rawUid;
    private String concatenatedUid;
    private String uidConfirmed;
    private String locateCode;
    // GSerialAssign
    private String customerNumber;
    private String custSerialNumber;
    private String assetId;
    private Long contractLine;

    public String getSerialnum() {
        return serialnum;
    }

    public void setSerialnum(String serialnum) {
        this.serialnum = serialnum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getStoredUid() {
        return storedUid;
    }

    public void setStoredUid(String storedUid) {
        this.storedUid = storedUid;
    }

    public String getRawUid() {
        return rawUid;
    }

    public void setRawUid(String rawUid) {
        this.rawUid = rawUid;
    }

    public String getConcatenatedUid() {
        return concatenatedUid;
    }

    public void setConcatenatedUid(String concatenatedUid) {
        this.concatenatedUid = concatenatedUid;
    }

    public String getUidConfirmed() {
        return uidConfirmed;
    }

    public void setUidConfirmed(String uidConfirmed) {
        this.uidConfirmed = uidConfirmed;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getCustSerialNumber() {
        return custSerialNumber;
    }

    public void setCustSerialNumber(String custSerialNumber) {
        this.custSerialNumber = custSerialNumber;
    }

    public String getAssetId() {
        return assetId;
    }

    public void setAssetId(String assetId) {
        this.assetId = assetId;
    }

    public Long getContractLine() {
        return contractLine;
    }

    public void setContractLine(Long contractLine) {
        this.contractLine = contractLine;
    }

    public void setContractLine(BigDecimal contractLine) {
        this.contractLine = contractLine.longValue();
    }

}
