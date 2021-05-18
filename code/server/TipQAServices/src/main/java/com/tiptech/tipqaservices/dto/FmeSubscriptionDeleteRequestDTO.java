// LINT_TAG E069CF1009C1D8B1EDC7A01A3A05FAEDF8FE3BBFECD31DFDA402AA77DECFAD35
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeSubscriptionDeleteRequestDTO extends BaseRequestDTO {
    private long fmesn;
    private String loginId;

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
}
