// LINT_TAG EFCD5E10035BBEA86FBAC22FE4D7B0AB69418BB96643449A426D38F3AF500DFC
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
