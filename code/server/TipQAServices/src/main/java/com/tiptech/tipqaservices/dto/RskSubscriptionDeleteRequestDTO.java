// LINT_TAG 55D3F96955108BA0133587AC671243E9D6C8730127700B95B10114803C4482BF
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
