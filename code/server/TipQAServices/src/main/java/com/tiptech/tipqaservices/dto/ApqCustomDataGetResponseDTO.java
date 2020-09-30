// LINT_TAG 80EEDF031E7B056324E6648890D716768D4801F774A93C53803BDDCDBD99D41A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ApqCustomDataGetResponseDTO extends BaseDTO {
    private List<ApqCustomData> customElementsData;

    public ApqCustomDataGetResponseDTO() {
    }

    public List<ApqCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<ApqCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }
}
