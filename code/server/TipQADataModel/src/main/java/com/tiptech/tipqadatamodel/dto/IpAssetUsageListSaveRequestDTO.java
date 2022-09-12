// LINT_TAG D9FC9CAB486535620123F5ACC8484DAEFBD0781B8B24D614DB220685CADD6519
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
