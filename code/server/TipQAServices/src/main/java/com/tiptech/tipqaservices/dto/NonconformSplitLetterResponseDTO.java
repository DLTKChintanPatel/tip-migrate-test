package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class NonconformSplitLetterResponseDTO  extends BaseDTO {
    private NonconformanceDTO nonconformanceDTO;
    private Nonconform createdNC;

    public NonconformanceDTO getNonconformanceDTO() {
        return nonconformanceDTO;
    }

    public void setNonconformanceDTO(NonconformanceDTO nonconformanceDTO) {
        this.nonconformanceDTO = nonconformanceDTO;
    }

    public Nonconform getCreatedNC() {
        return createdNC;
    }

    public void setCreatedNC(Nonconform createdNC) {
        this.createdNC = createdNC;
    }
}
