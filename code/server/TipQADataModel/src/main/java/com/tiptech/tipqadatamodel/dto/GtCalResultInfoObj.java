// LINT_TAG C38602A0234C8C5FED751F2D94B6E8ECC4E9938AE3C04B6DB6AC44937119B853
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author Dhaivat
 */
public class GtCalResultInfoObj {
    private String critCode;
    private String critType;
    private long critSn;
    private String businessUnit;
    private String measurementType;
    private String preloadQtyType;
    private Long numberRowsPerPiece;
    private long sampleSize;

    public GtCalResultInfoObj(Object[] element) {
        this.critCode = (String)element[0];
        this.critType = (String)element[1];
        this.critSn = ((BigDecimal)element[2]).longValue();
        this.businessUnit = (String)element[3];
        this.measurementType = (String)element[4];
        this.preloadQtyType = (String)element[5];
        this.numberRowsPerPiece = (element[6] != null ? ((BigDecimal)element[6]).longValue() : 0);
        this.sampleSize = 0;
    }
    
    

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMeasurementType() {
        return measurementType;
    }

    public void setMeasurementType(String measurementType) {
        this.measurementType = measurementType;
    }

    public String getPreloadQtyType() {
        return preloadQtyType;
    }

    public void setPreloadQtyType(String preloadQtyType) {
        this.preloadQtyType = preloadQtyType;
    }

    public Long getNumberRowsPerPiece() {
        return numberRowsPerPiece;
    }

    public void setNumberRowsPerPiece(Long numberRowsPerPiece) {
        this.numberRowsPerPiece = numberRowsPerPiece;
    }

    public long getSampleSize() {
        return sampleSize;
    }

    public void setSampleSize(long sampleSize) {
        this.sampleSize = sampleSize;
    }
    
    
}
