package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class RecordToolUsageResponseDTO extends BaseDTO{
    public Boolean isMasterUdpated;

    public Boolean getIsMasterUdpated() {
        return isMasterUdpated;
    }

    public void setIsMasterUdpated(Boolean isMasterUdpated) {
        this.isMasterUdpated = isMasterUdpated;
    }    
}
