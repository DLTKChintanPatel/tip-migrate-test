package com.tiptech.tipqaweb.dto;

import java.io.Serializable;

public class MemoRequestDTO implements Serializable {
    private String moduleType;
    private String rStatus;
    private String businessUnit;
    private long mtsn;

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public void setMtsn(long mtsn) {
        this.mtsn = mtsn;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public long getMtsn() {
        return mtsn;
    }

    public String getModuleType() {
        return moduleType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }
}
