// LINT_TAG 1B1FB3102FED0491AC9B3CBE2BC1672D13AF2921EA11EDBF359CB0B04785AF4A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtCalCriteria;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ExistingCriteriaResponseDTO extends BaseRequestDTO {
    private List<GtCalCriteria> criteriaList;

    public List<GtCalCriteria> getCriteriaList() {
        return criteriaList;
    }

    public void setCriteriaList(List<GtCalCriteria> criteriaList) {
        this.criteriaList = criteriaList;
    }
}
