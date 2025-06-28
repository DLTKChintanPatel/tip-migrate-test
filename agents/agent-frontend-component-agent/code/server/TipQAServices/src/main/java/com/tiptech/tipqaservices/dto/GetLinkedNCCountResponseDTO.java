package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class GetLinkedNCCountResponseDTO extends BaseDTO {
    Long linkedNcCount;

    public Long getLinkedNcCount() {
        return linkedNcCount;
    }

    public void setLinkedNcCount(Long linkedNcCount) {
        this.linkedNcCount = linkedNcCount;
    }
}
