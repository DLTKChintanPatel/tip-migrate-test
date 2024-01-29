/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

/**
 *
 * @author mob
 */
public class SrBaseScale implements java.io.Serializable {
    
    private long daysEarlyLate;
    private BigDecimal scaleFactor;
    private String businessUnit;
    private String srCategory;

    public long getDaysEarlyLate() {
        return daysEarlyLate;
    }

    public void setDaysEarlyLate(long daysEarlyLate) {
        this.daysEarlyLate = daysEarlyLate;
    }

    public BigDecimal getScaleFactor() {
        return scaleFactor;
    }

    public void setScaleFactor(BigDecimal scaleFactor) {
        this.scaleFactor = scaleFactor;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }
    
    
}
