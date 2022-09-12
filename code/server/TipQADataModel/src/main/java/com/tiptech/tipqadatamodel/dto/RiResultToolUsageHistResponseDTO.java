// LINT_TAG A36D02A5D04AD19A3D389821B0B125E00A960760B8BE89C2BC8B6A999186D686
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
