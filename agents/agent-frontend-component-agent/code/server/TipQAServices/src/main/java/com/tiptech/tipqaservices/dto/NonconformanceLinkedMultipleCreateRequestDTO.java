// LINT_TAG B8D967C3BCFA0C703F8064375EDFB3A820BB2CF173542071AA4618BFD94A3201
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;


public class NonconformanceLinkedMultipleCreateRequestDTO extends BaseRequestDTO{
    private List<NonconformanceLinkedCreateRequestDTO> nonconformanceDtoList;

    public List<NonconformanceLinkedCreateRequestDTO> getNonconformanceDtoList() {
        return nonconformanceDtoList;
    }

    public void setNonconformanceDtoList(List<NonconformanceLinkedCreateRequestDTO> nonconformanceDtoList) {
        this.nonconformanceDtoList = nonconformanceDtoList;
    }
}
