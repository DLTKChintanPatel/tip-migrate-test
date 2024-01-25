// LINT_TAG 6E9F9D32A740A9D43D3AFBBD0107236E562A1240DF288824CE00C6C773F0EB14

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqSubscriptionListRequestDTO extends BaseRequestDTO{
    private Long apqsn;

    public Long getApqsn() {
        return apqsn;
    }

    public void setApqsn(Long apqsn) {
        this.apqsn = apqsn;
    }
}
