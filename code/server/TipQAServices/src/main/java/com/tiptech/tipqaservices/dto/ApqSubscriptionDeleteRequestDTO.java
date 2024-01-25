// LINT_TAG 2C9E9B4AA9892A06D849A3B5C0D0ADEB1C283C0E2A5E5AC0C45ABB80BBBBED99
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqSubscriptionDeleteRequestDTO extends BaseRequestDTO {
    private long apqsn;
    private String loginId;

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
}
