// LINT_TAG E09B77165D69F44367527B46D4D6A94D95E1BC569527CE035EC71FECDA75CA92
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class RiCriteriaReqToolListResponseDTO extends BaseDTO {
    private List<RiCritRequiredTools> riCritRequiredToolsList;

    public List<RiCritRequiredTools> getRiCritRequiredToolsList() {
        return riCritRequiredToolsList;
    }

    public void setRiCritRequiredToolsList(List<RiCritRequiredTools> riCritRequiredToolsList) {
        this.riCritRequiredToolsList = riCritRequiredToolsList;
    }
}
