// LINT_TAG 5A3C39EB0D7E8CAAD0C9F2F9233B8087BF35F76E40AD65CB155E0AF9F4CB8E07
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class RIAssetUsageListResponseDTO extends BaseDTO{
    private List<RiToolUsageDTO> riToolUsageDTOList;

    public List<RiToolUsageDTO> getRiToolUsageDTOList() {
        return riToolUsageDTOList;
    }

    public void setRiToolUsageDTOList(List<RiToolUsageDTO> riToolUsageDTOList) {
        this.riToolUsageDTOList = riToolUsageDTOList;
    }
}
