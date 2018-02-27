//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class TestInspectComponentsDTO {
  
    private String defectCode;
    private BigDecimal defectQty;
    private Boolean ncRequired;
    private Boolean failChainRequired;
    private String partNumber;
    private String serialNumber;
    private String refDesignator;
    private String dateCode;
    private String heatCode;
    private String lotCode;
    private String traceCode;
    private String supplier;
    private String siteCode;
    private String operatorResponsible;

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public BigDecimal getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(BigDecimal defectQty) {
        this.defectQty = defectQty;
    }

    public Boolean getNcRequired() {
        return ncRequired;
    }

    public void setNcRequired(Boolean ncRequired) {
        this.ncRequired = ncRequired;
    }

    public Boolean getFailChainRequired() {
        return failChainRequired;
    }

    public void setFailChainRequired(Boolean failChainRequired) {
        this.failChainRequired = failChainRequired;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getRefDesignator() {
        return refDesignator;
    }

    public void setRefDesignator(String refDesignator) {
        this.refDesignator = refDesignator;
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

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getOperatorResponsible() {
        return operatorResponsible;
    }

    public void setOperatorResponsible(String operatorResponsible) {
        this.operatorResponsible = operatorResponsible;
    }
}
