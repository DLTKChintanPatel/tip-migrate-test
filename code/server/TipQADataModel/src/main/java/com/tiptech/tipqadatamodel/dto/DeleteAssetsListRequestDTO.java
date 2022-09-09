// LINT_TAG 8DDD7873464D3B6B3AB6BD8D4BAD7728C0A429E2B7422B2FED05D0C14B7FF9EC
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
