package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class IpAssetUsageListResponseDTO extends BaseDTO{
    private List<IpToolUsageDTO> ipToolUsageDTOList;

    public List<IpToolUsageDTO> getIpToolUsageDTOList() {
        return ipToolUsageDTOList;
    }

    public void setIpToolUsageDTOList(List<IpToolUsageDTO> ipToolUsageDTOList) {
        this.ipToolUsageDTOList = ipToolUsageDTOList;
    }
}
