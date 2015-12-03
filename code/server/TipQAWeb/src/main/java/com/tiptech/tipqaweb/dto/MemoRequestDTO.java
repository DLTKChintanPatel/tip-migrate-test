package com.tiptech.tipqaweb.dto;

public class MemoRequestDTO extends UserLoginResponseDTO {
    private String moduleType;
    private String rStatus;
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
