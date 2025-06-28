// LINT_TAG AE53DB16A766DFFAFA7325A5B9D4B772EDCF7F43741464F114F4F6D55F515EA2
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskActionHistoryListRequestDTO extends BaseRequestDTO {
    private long rsksn;

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
    }
}
