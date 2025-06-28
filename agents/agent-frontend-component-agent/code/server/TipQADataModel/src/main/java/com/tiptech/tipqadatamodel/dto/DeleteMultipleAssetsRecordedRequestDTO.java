// LINT_TAG 74C9199883EE615D71A6DDE09C48258FC50681B41375FF0FABAB06C22F59E2DF
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class DeleteMultipleAssetsRecordedRequestDTO extends BaseRequestDTO{
    List<RiToolUsageDTO> riToolUsageDTOList;

    public List<RiToolUsageDTO> getRiToolUsageDTOList() {
        return riToolUsageDTOList;
    }

    public void setRiToolUsageDTOList(List<RiToolUsageDTO> riToolUsageDTOList) {
        this.riToolUsageDTOList = riToolUsageDTOList;
    }
}
