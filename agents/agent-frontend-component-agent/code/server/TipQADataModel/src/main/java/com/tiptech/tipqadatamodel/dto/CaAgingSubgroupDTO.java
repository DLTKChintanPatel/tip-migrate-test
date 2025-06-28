// LINT_TAG 9B4AF356406E7240DB55F83B3E9246C319DC672660EFBF897C751248FC7F4273
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author rs
 */
public class CaAgingSubgroupDTO {
    private String beforeStatus;
    private String afterStatus;
    private Long caQty;
    private BigDecimal delayTime;
    private BigDecimal avgHoursDelay;
    private BigDecimal avgDaysDelay;

    public String getBeforeStatus() {
        return beforeStatus;
    }

    public void setBeforeStatus(String beforeStatus) {
        this.beforeStatus = beforeStatus;
    }

    public String getAfterStatus() {
        return afterStatus;
    }

    public void setAfterStatus(String afterStatus) {
        this.afterStatus = afterStatus;
    }

    public Long getCaQty() {
        return caQty;
    }

    public void setCaQty(Long caQty) {
        this.caQty = caQty;
    }

    public BigDecimal getDelayTime() {
        return delayTime;
    }

    public void setDelayTime(BigDecimal delayTime) {
        this.delayTime = delayTime;
    }

    public BigDecimal getAvgHoursDelay() {
        return avgHoursDelay;
    }

    public void setAvgHoursDelay(BigDecimal avgHoursDelay) {
        this.avgHoursDelay = avgHoursDelay;
    }

    public BigDecimal getAvgDaysDelay() {
        return avgDaysDelay;
    }

    public void setAvgDaysDelay(BigDecimal avgDaysDelay) {
        this.avgDaysDelay = avgDaysDelay;
    }
}
