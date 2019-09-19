// LINT_TAG 98A063FA89F516C936A63C2EAA1904683A09EFE031ADDBE625ADE32786E82FE4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RouteOpCodesRequestDTO extends BaseRequestDTO {
    private Long planNumber;

    public Long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
    }
}
