package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class GetOpenLinkedNCCountResponseDTO extends BaseDTO {
    Long openLinkedNcCount;

    public Long getOpenLinkedNcCount() {
        return openLinkedNcCount;
    }

    public void setOpenLinkedNcCount(Long totalOpenLinkedNcCount) {
        this.openLinkedNcCount = totalOpenLinkedNcCount;
    }
}
