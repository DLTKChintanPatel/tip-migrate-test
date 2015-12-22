package com.tiptech.tipqaweb.dto;

import java.math.BigDecimal;

public class LowerConfigurationDTO {

    private String llSerialNumber;
    private String lotCode;
    private String heatCode;
    private BigDecimal llQuantity;
    private String llPartNumber;
    private String llPartDesc;
    private String llRefDesignator;
    private String llDesignRevision;
    private long llCustMtsn;
    private long attachmentGrp;
    private String traceBySerialNumber;
    private String traceByLotCode;
    private String traceByHeatCode;

    public String getLlSerialNumber() {
        return llSerialNumber;
    }

    public void setLlSerialNumber(String llSerialNumber) {
        this.llSerialNumber = llSerialNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public BigDecimal getLlQuantity() {
        return llQuantity;
    }

    public void setLlQuantity(BigDecimal llQuantity) {
        this.llQuantity = llQuantity;
    }

    public String getLlPartNumber() {
        return llPartNumber;
    }

    public void setLlPartNumber(String llPartNumber) {
        this.llPartNumber = llPartNumber;
    }

    public String getLlPartDesc() {
        return llPartDesc;
    }

    public void setLlPartDesc(String llPartDesc) {
        this.llPartDesc = llPartDesc;
    }

    public String getLlRefDesignator() {
        return llRefDesignator;
    }

    public void setLlRefDesignator(String llRefDesignator) {
        this.llRefDesignator = llRefDesignator;
    }

    public String getLlDesignRevision() {
        return llDesignRevision;
    }

    public void setLlDesignRevision(String llDesignRevision) {
        this.llDesignRevision = llDesignRevision;
    }

    public long getLlCustMtsn() {
        return llCustMtsn;
    }

    public void setLlCustMtsn(long llCustMtsn) {
        this.llCustMtsn = llCustMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public String getTraceByLotCode() {
        return traceByLotCode;
    }

    public void setTraceByLotCode(String traceByLotCode) {
        this.traceByLotCode = traceByLotCode;
    }

    public String getTraceByHeatCode() {
        return traceByHeatCode;
    }

    public void setTraceByHeatCode(String traceByHeatCode) {
        this.traceByHeatCode = traceByHeatCode;
    }

}
