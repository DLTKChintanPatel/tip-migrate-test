// LINT_TAG 6C33E06E496EF365C38D95B5810347F5F7895339B5D60E7EB4FB0BD01457999D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TraceableCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LowerLevelResponseDTO;

import java.util.List;

public class TraceableConfigCustomDataResponseDTO extends BaseDTO {
    private List<TraceableCustomData> customElementsData;
    private List<LowerLevelResponseDTO> lowerLevelList;

    public List<TraceableCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<TraceableCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public List<LowerLevelResponseDTO> getLowerLevelList() {
        return lowerLevelList;
    }

    public void setLowerLevelList(List<LowerLevelResponseDTO> lowerLevelList) {
        this.lowerLevelList = lowerLevelList;
    }
}
