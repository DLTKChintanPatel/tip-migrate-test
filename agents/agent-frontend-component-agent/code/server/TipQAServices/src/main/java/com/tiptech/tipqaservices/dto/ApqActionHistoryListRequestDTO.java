// LINT_TAG AE53DB16A766DFFAFA7325A5B9D4B772EDCF7F43741464F114F4F6D55F515EA2
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqActionHistoryListRequestDTO extends BaseRequestDTO {
    private long apqsn;

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
    }
}
