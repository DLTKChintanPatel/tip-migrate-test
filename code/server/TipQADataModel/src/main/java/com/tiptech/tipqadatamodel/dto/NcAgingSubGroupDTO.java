// LINT_TAG CE637B8C9515F3AC980662727F1A66BCC3587A56E44F25F4EE33F977A44633B0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author sanjatul
 */
public class NcAgingSubGroupDTO {
    
    private String beforeStatus;
    private String afterStatus;
    private Long ncQty;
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

    public Long getNcQty() {
        return ncQty;
    }

    public void setNcQty(Long ncQty) {
        this.ncQty = ncQty;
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
