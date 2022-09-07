// LINT_TAG 37A631C3771FD6C146B721546C9A4615BBCC03984959511351BE91265F0EEBF2
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class RIAssetUsageListResponseDTO extends BaseDTO{
    List<RiToolUsageDTO> riToolUsageDTOList;

    public List<RiToolUsageDTO> getRiToolUsageDTOList() {
        return riToolUsageDTOList;
    }

    public void setRiToolUsageDTOList(List<RiToolUsageDTO> riToolUsageDTOList) {
        this.riToolUsageDTOList = riToolUsageDTOList;
    }
}
