// LINT_TAG 4BF34D7ADFD7E4F85F4F3EC13C3EE013CFAE21DFE6660A8EF82F5EFC14F5CC6A
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiResultToolUsageHist;

import java.util.List;

public class RiResultToolUsageHistResponseDTO extends BaseDTO {
    private List<RiResultToolUsageHist> riResultToolUsageHistList;

    public List<RiResultToolUsageHist> getRiResultToolUsageHistList() {
        return riResultToolUsageHistList;
    }

    public void setRiResultToolUsageHistList(List<RiResultToolUsageHist> riResultToolUsageHistList) {
        this.riResultToolUsageHistList = riResultToolUsageHistList;
    }
}
