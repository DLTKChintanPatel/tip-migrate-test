package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class NonconformSplitTraceResponseDTO extends BaseDTO {

    private NonconformanceDTO nonconformanceDTO;
    private List<Nonconform> createdNC;

    public NonconformanceDTO getNonconformanceDTO() {
        return nonconformanceDTO;
    }

    public void setNonconformanceDTO(NonconformanceDTO nonconformanceDTO) {
        this.nonconformanceDTO = nonconformanceDTO;
    }

    public List<Nonconform> getCreatedNC() {
        return createdNC;
    }

    public void setCreatedNC(List<Nonconform> createdNC) {
        this.createdNC = createdNC;
    }
}
