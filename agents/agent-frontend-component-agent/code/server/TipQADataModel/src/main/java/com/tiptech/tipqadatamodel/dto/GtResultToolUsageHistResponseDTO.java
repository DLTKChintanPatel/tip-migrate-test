package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtResultToolUsageHist;


import java.util.List;

public class GtResultToolUsageHistResponseDTO extends BaseDTO{
    private List<GtResultToolUsageHist> gtResultToolUsageHistList;

    public List<GtResultToolUsageHist> getGtResultToolUsageHistList() {
        return gtResultToolUsageHistList;
    }

    public void setGtResultToolUsageHistList(List<GtResultToolUsageHist> gtResultToolUsageHistList) {
        this.gtResultToolUsageHistList = gtResultToolUsageHistList;
    }
}
