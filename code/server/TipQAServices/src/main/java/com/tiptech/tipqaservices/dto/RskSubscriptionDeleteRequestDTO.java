// LINT_TAG 31FD060623C50E94AFC6E5908FC3B9741DDDAA3B71B07BA5C25CE0D576B3049E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskSubscriptionDeleteRequestDTO extends BaseRequestDTO {
    private long rsksn;
    private String loginId;

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
}
