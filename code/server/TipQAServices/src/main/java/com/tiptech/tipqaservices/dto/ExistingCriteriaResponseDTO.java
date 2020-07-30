// LINT_TAG 1BE087597C8D0D9E372FFFFC966A086D7E8808FF682400C61DDCCF8D6D8E181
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
