// LINT_TAG D038DF75B87F1E5BBD160125EAF7095F492D16309F7EDE5C0572C98F91A0BCCB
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
public class SrBaseScale extends DomainBase {
    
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

    public String getParentRecordBusinessUnitKey() {
        return srCategory + '-' + businessUnit;
    }
}
