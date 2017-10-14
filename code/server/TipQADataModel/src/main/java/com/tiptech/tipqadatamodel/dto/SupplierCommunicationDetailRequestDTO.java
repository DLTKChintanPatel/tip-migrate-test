/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

/**
 * author: mwi
 */

public class SupplierCommunicationDetailRequestDTO {
    private String configName;
    private String businessUnit;
    private long srVendorLetterPk;
    private long addressMtsn;
    private long introMtsn;
    private long trendsMtsn;
    private long goalsMtsn;
    private long closeMtsn;
    
    public String getConfigName() {
        return configName;
    }

    public void setConfigName(String configName) {
        this.configName = configName;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getSrVendorLetterPk() {
        return srVendorLetterPk;
    }

    public void setSrVendorLetterPk(long srVendorLetterPk) {
        this.srVendorLetterPk = srVendorLetterPk;
    }

    public long getAddressMtsn() {
        return addressMtsn;
    }

    public void setAddressMtsn(long addressMtsn) {
        this.addressMtsn = addressMtsn;
    }

    public long getIntroMtsn() {
        return introMtsn;
    }

    public void setIntroMtsn(long introMtsn) {
        this.introMtsn = introMtsn;
    }

    public long getTrendsMtsn() {
        return trendsMtsn;
    }

    public void setTrendsMtsn(long trendsMtsn) {
        this.trendsMtsn = trendsMtsn;
    }

    public long getGoalsMtsn() {
        return goalsMtsn;
    }

    public void setGoalsMtsn(long goalsMtsn) {
        this.goalsMtsn = goalsMtsn;
    }

    public long getCloseMtsn() {
        return closeMtsn;
    }

    public void setCloseMtsn(long closeMtsn) {
        this.closeMtsn = closeMtsn;
    }
    
}