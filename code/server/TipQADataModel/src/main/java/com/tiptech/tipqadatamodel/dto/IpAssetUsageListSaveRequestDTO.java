// LINT_TAG 2A354A8249C04BECFD1CA74FDBBB3428B28AA467A097C61849AD4169BA93A73E
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.IpResultToolUsage;

import java.util.List;

public class IpAssetUsageListSaveRequestDTO extends BaseRequestDTO{
    private List<IpResultToolUsage>  ipResultToolUsageList;

    public List<IpResultToolUsage> getIpResultToolUsageList() {
        return ipResultToolUsageList;
    }

    public void setIpResultToolUsageList(List<IpResultToolUsage> ipResultToolUsageList) {
        this.ipResultToolUsageList = ipResultToolUsageList;
    }
}
