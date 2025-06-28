//mwi 4/14/2016 31946
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import java.util.List;

public class IpToolUsageResponseDTO extends BaseDTO{
    
    private List<IpToolUsageDTO> ipToolUsage;

    public List<IpToolUsageDTO> getIpToolUsage() {
        return ipToolUsage;
    }

    public void setIpToolUsage(List<IpToolUsageDTO> ipToolUsage) {
        this.ipToolUsage = ipToolUsage;
    }
}