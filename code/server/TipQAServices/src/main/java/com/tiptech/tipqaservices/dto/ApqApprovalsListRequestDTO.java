// LINT_TAG 289928F2429AAB3BA5BA35C98C9DB71D296371F56A5003874381B7068635C4BF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqApprovalsListRequestDTO extends BaseRequestDTO  {
    private Long apqsn;

    public Long getApqsn() {
        return apqsn;
    }

    public void setApqsn(Long apqsn) {
        this.apqsn = apqsn;
    }
}
