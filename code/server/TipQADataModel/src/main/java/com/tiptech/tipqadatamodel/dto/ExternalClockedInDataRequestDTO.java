package com.tiptech.tipqadatamodel.dto;

public class ExternalClockedInDataRequestDTO extends BaseRequestDTO {
    private String loginId;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
}
