// LINT_TAG 31106ADE075729F266BEC53C679FD378B3A8016D6017762EC8BB8664A5A857D0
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
