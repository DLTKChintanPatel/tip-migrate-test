// LINT_TAG 8C4FCC80F26B38D91E262D989903A732C4BB13C8ECF0BB0A7C959E0915374C12
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpSkipLot;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class IpSkipLotSaveUpdateRequestResponseDTO extends BaseRequestDTO {
    private IpSkipLot ipSkipLotRecord;
    private boolean newRecord;

    public IpSkipLot getIpSkipLotRecord() {
        return ipSkipLotRecord;
    }

    public void setIpSkipLotRecord(IpSkipLot ipSkipLotRecord) {
        this.ipSkipLotRecord = ipSkipLotRecord;
    }

    public boolean isNewRecord() {
        return newRecord;
    }

    public void setNewRecord(boolean newRecord) {
        this.newRecord = newRecord;
    }
}
