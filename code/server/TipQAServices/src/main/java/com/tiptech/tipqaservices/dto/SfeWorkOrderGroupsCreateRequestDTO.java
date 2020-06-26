// LINT_TAG 22E50F08671C25582D6FDBE15017CD09491222E44449FEA73D52A20FC260BE0C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class SfeWorkOrderGroupsCreateRequestDTO extends BaseRequestDTO {
    private List<Long> minStepSnList;

    public List<Long> getMinStepSnList() {
        return minStepSnList;
    }

    public void setMinStepSnList(List<Long> minStepSnList) {
        this.minStepSnList = minStepSnList;
    }
}
