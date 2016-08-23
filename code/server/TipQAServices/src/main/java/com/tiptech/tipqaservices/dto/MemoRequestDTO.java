package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class MemoRequestDTO extends BaseDTO {
    private String moduleType;
    private String rStatus;
    private long mtsn;
    private String businessUnit;
    public String getBusinessUnit() {
        return businessUnit;
    }
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public void setMtsn(long mtsn) {
        this.mtsn = mtsn;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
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
}
