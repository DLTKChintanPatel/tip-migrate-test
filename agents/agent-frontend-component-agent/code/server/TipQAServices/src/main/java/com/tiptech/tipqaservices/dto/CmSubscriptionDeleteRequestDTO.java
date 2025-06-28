// LINT_TAG 48E1C2CC77F0C4A05390B6FA9D9E72EE3018D85E7539E09996356E7CC57BF9AE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmSubscriptionDeleteRequestDTO extends BaseRequestDTO {
    private long cmsn;
    private String loginId;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
}
