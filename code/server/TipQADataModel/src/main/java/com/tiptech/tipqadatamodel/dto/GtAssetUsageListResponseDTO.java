// LINT_TAG 7A3722CD4EB9F2525BF660E0AD1998D9E554E9598B7E6831C70ADF4EF9807B57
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
