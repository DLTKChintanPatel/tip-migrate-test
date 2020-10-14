// LINT_TAG 3F78BD16CAFCC5CC0EB454E30F5D3834BED02532652601CA2005E0D3548BBB78
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author mwi
 */
public class QIFCriteriaDataDTO {
    
    private String critCode;
    private String critDesc;
    private String measurementReq;
    private String specMin;
    private String specMax;
    private String target;
    private String bilateralTolerance;
    private String measurementType;
    private String toleranceType;
    private String minDecimalPrecision;
    private String instText;
    private String isInstTextRevised;

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public String getMeasurementReq() {
        return measurementReq;
    }

    public void setMeasurementReq(String measurementReq) {
        this.measurementReq = measurementReq;
    }

    public String getSpecMin() {
        return specMin;
    }

    public void setSpecMin(String specMin) {
        this.specMin = specMin;
    }

    public String getSpecMax() {
        return specMax;
    }

    public void setSpecMax(String specMax) {
        this.specMax = specMax;
    }

    public String getTarget() {
        return target;
    }

    public void setTarget(String target) {
        this.target = target;
    }

    public String getBilateralTolerance() {
        return bilateralTolerance;
    }

    public void setBilateralTolerance(String bilateralTolerance) {
        this.bilateralTolerance = bilateralTolerance;
    }

    public String getMeasurementType() {
        return measurementType;
    }

    public void setMeasurementType(String measurementType) {
        this.measurementType = measurementType;
    }

    public String getToleranceType() {
        return toleranceType;
    }

    public void setToleranceType(String toleranceType) {
        this.toleranceType = toleranceType;
    }

    public String getMinDecimalPrecision() {
        return minDecimalPrecision;
    }

    public void setMinDecimalPrecision(String minDecimalPrecision) {
        this.minDecimalPrecision = minDecimalPrecision;
    }

    public String getInstText() { return instText; }

    public void setInstText(String instText) { this.instText = instText; }

    public String getIsInstTextRevised() { return isInstTextRevised; }

    public void setIsInstTextRevised(String isInstTextRevised) { this.isInstTextRevised = isInstTextRevised; }
}
