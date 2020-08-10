// LINT_TAG 18E531592F4CDAAEECC64DA9A35010D2F50715CBE68E38728AD728DA9AAD51EC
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
