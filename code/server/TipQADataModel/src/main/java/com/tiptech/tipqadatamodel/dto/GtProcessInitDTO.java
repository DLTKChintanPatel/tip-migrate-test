// LINT_TAG EBB6EA053FDEB8893377A312542AD9D4F5249A02659C42ACE0CEA0EC90D30B27
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class GtProcessInitDTO {
    
    private Long temperature;
    private Long humidity;
    
    // calibration init 
    //(N = New Article && I = Inspection Calibration)
    private String toolsType;
    
    //PM init
    private boolean newArticle;
    private boolean weekly;
    private boolean monthly;
    private boolean quarterly;
    private boolean semiAnnual;
    private boolean annual;
    private boolean uses;
    private boolean interval;
    
    //add in procedure codes object 

    public Long getTemperature() {
        return temperature;
    }

    public void setTemperature(Long temperature) {
        this.temperature = temperature;
    }

    public Long getHumidity() {
        return humidity;
    }

    public void setHumidity(Long humidity) {
        this.humidity = humidity;
    }

    public String getToolsType() {
        return toolsType;
    }

    public void setToolsType(String toolsType) {
        this.toolsType = toolsType;
    }

    public boolean isNewArticle() {
        return newArticle;
    }

    public void setNewArticle(boolean newArticle) {
        this.newArticle = newArticle;
    }

    public boolean isWeekly() {
        return weekly;
    }

    public void setWeekly(boolean weekly) {
        this.weekly = weekly;
    }

    public boolean isMonthly() {
        return monthly;
    }

    public void setMonthly(boolean monthly) {
        this.monthly = monthly;
    }

    public boolean isQuarterly() {
        return quarterly;
    }

    public void setQuarterly(boolean quarterly) {
        this.quarterly = quarterly;
    }

    public boolean isSemiAnnual() {
        return semiAnnual;
    }

    public void setSemiAnnual(boolean semiAnnual) {
        this.semiAnnual = semiAnnual;
    }

    public boolean isAnnual() {
        return annual;
    }

    public void setAnnual(boolean annual) {
        this.annual = annual;
    }

    public boolean isUses() {
        return uses;
    }

    public void setUses(boolean uses) {
        this.uses = uses;
    }

    public boolean isInterval() {
        return interval;
    }

    public void setInterval(boolean interval) {
        this.interval = interval;
    }
    
    
    
}
