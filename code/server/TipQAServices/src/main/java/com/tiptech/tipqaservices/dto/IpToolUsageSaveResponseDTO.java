package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;

public class IpToolUsageSaveResponseDTO extends BaseDTO{
    
    private IpToolUsageDTO ipToolUsage;

    public IpToolUsageDTO getIpToolUsage() {
        return ipToolUsage;
    }

    public void setIpToolUsage(IpToolUsageDTO ipToolUsage) {
        this.ipToolUsage = ipToolUsage;
    }
}

