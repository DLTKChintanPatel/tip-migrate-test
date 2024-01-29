// LINT_TAG 35A8055E7E4F3AE5679C24FB8B1D582A7D26B663CE8B1049604C2D163A3758E1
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
