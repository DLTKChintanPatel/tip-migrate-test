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
public class SpBlendMonthSummary {
    private BigDecimal qualitySummary = BigDecimal.ZERO;
    private BigDecimal deliverySummary = BigDecimal.ZERO;
    private BigDecimal overallSummary = BigDecimal.ZERO;

    public BigDecimal getQualitySummary() {
        return qualitySummary;
    }

    public void setQualitySummary(BigDecimal qualitySummary) {
        this.qualitySummary = qualitySummary;
    }

    public BigDecimal getDeliverySummary() {
        return deliverySummary;
    }

    public void setDeliverySummary(BigDecimal deliverySummary) {
        this.deliverySummary = deliverySummary;
    }

    public BigDecimal getOverallSummary() {
        return overallSummary;
    }

    public void setOverallSummary(BigDecimal overallSummary) {
        this.overallSummary = overallSummary;
    }

    
    
}
