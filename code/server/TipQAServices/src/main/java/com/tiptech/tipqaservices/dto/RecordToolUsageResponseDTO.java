package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class RecordToolUsageResponseDTO extends BaseDTO{
    public boolean isMasterUdpated;

    public boolean getIsMasterUdpated() {
        return isMasterUdpated;
    }

    public void setIsMasterUdpated(boolean isMasterUdpated) {
        this.isMasterUdpated = isMasterUdpated;
    }    
}
