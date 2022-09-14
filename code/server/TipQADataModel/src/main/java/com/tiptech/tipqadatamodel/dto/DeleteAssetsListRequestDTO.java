// LINT_TAG 55141EC2278DC63FA75830C8341BF9FB2D81D50CDDAB52D74680D5480EF8E905
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class DeleteAssetsListRequestDTO extends BaseRequestDTO{
    private List<IpToolUsageDTO> ipToolUsageDTOList;

    public List<IpToolUsageDTO> getIpToolUsageDTOList() {
        return ipToolUsageDTOList;
    }

    public void setIpToolUsageDTOList(List<IpToolUsageDTO> ipToolUsageDTOList) {
        this.ipToolUsageDTOList = ipToolUsageDTOList;
    }
}
