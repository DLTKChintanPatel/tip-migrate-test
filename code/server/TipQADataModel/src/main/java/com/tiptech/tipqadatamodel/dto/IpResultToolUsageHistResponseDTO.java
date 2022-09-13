// LINT_TAG CA0416B29F3E9AAEB63BE5DEC4ABD5DD0C23547C80AEE1C35D6AC4DB2F622858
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
