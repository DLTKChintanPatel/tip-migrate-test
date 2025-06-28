// LINT_TAG 73E340CF017A059E55A9C92DF963032CDE36E2E247E3F0A0514D7BC750B9B431
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GtAssetUsageListResponseDTO extends BaseDTO{
    private List<GtToolUsageDTO> gtToolUsageDTOList;

    public List<GtToolUsageDTO> getGtToolUsageDTOList() {
        return gtToolUsageDTOList;
    }

    public void setGtToolUsageDTOList(List<GtToolUsageDTO> gtToolUsageDTOList) {
        this.gtToolUsageDTOList = gtToolUsageDTOList;
    }
}
