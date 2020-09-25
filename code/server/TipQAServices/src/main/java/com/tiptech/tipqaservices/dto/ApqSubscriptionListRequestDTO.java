// LINT_TAG 389BA19EB6B60BAE025468637EF5AAF33C8E086A20C7D13C7AA6BBB4E9223176

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqSubscriptionListRequestDTO extends BaseRequestDTO{
    private Long apqsn;
    private String loginId;

    public Long getApqsn() {
        return apqsn;
    }

    public void setApqsn(Long apqsn) {
        this.apqsn = apqsn;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
}
