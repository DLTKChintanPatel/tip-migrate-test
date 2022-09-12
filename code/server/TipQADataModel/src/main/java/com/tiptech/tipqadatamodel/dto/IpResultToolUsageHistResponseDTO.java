// LINT_TAG ED77493ADC0CD5A048B992EBED139F5561577DA3CF0723ACA33D7DA9915CB18
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.IpResultToolUsageHist;

import java.util.List;

public class IpResultToolUsageHistResponseDTO extends BaseDTO{
    private List<IpResultToolUsageHist> ipResultToolUsageHistList;

    public List<IpResultToolUsageHist> getIpResultToolUsageHistList() {
        return ipResultToolUsageHistList;
    }

    public void setIpResultToolUsageHistList(List<IpResultToolUsageHist> ipResultToolUsageHistList) {
        this.ipResultToolUsageHistList = ipResultToolUsageHistList;
    }
}
