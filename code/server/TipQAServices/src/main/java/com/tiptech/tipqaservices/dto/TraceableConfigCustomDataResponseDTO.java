// LINT_TAG A4B2CB6B603B256A103261AEEAC32C3DE7358330013FF6A710DC11EBD660FF49
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TraceableCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class TraceableConfigCustomDataResponseDTO extends BaseDTO {
    private List<TraceableCustomData> customElementsData;

    public List<TraceableCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<TraceableCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }
}
