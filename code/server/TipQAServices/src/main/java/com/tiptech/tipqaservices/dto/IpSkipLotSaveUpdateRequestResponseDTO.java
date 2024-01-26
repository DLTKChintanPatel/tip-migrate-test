// LINT_TAG 954237FFF5705F1875B69A0E9E775606B53AADC9C0555FF02222498930A3213C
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
