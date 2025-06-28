// LINT_TAG 5D98E57E612B52DC6CD149E646BC31806EC217BDB6C1084AAE15E6D9633804A8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 * This class is intended to carry the NCSerialData payload. We can use this
 * object to contain the NCSerialCls, Disp, Serial Master,... and all other
 * NcSerial data.
 *
 */
public class NcSerialDataDTO {

    /**
     * NcSerialCls data
     */
    private long ncSerialPk;
    private long ncsn;
    private String ncLetter;
    private long lineNumber;
    private String businessUnit;
    private long ncTransactSn;
    private BigDecimal quantity;

    /**
     * NcSerialMaster data *
     */
    private long ncSerialMasterPk;
    private String sn;
    private String dateCode;
    private String heatCode;
    private String lotCode;
    private String traceCode;
    private Long modLinkTransactSn;
    private String modLinkFrom;
    private String storedUid;
    private String rawUid;
    private String concatenatedUid;
    
    private String disposition;
    private String mrpDisCode;

    
    public NcSerialDataDTO() {
        super();
    }

    /* Getters and Setters */
    public long getNcSerialPk() {
        return ncSerialPk;
    }

    public void setNcSerialClsPk(long ncSerialPk) {
        this.ncSerialPk = ncSerialPk;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public void setNcsn(BigDecimal ncsn) {
        this.ncsn = ncsn.longValueExact();
    }
    
    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public void setLineNumber(BigDecimal lineNumber) {
        this.lineNumber = lineNumber.longValueExact();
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

    public void setNcTransactSn(long ncTransactSn) {
        this.ncTransactSn = ncTransactSn;
    }

    public void setNcTransactSn(BigDecimal ncTransactSn) {
        this.ncTransactSn = ncTransactSn.longValue();
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public long getNcSerialMasterPk() {
        return ncSerialMasterPk;
    }

    public void setNcSerialMasterPk(long ncSerialMasterPk) {
        this.ncSerialMasterPk = ncSerialMasterPk;
    }

    public void setNcSerialMasterPk(BigDecimal ncSerialMasterPk) {
        this.ncSerialMasterPk = ncSerialMasterPk.longValueExact();
    }

    public String getSn() {
        return sn;
    }

    public void setSn(String sn) {
        this.sn = sn;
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

    public Long getModLinkTransactSn() {
        return modLinkTransactSn;
    }

    public void setModLinkTransactSn(Long modLinkTransactSn) {
        this.modLinkTransactSn = modLinkTransactSn;
    }

    public void setModLinkTransactSn(BigDecimal modLinkTransactSn) {
        if (modLinkTransactSn != null) { this.modLinkTransactSn = modLinkTransactSn.longValueExact(); };
    }
    
    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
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

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public String getMrpDisCode() {
        return mrpDisCode;
    }

    public void setMrpDisCode(String mrpDisCode) {
        this.mrpDisCode = mrpDisCode;
    }
    
    
}
