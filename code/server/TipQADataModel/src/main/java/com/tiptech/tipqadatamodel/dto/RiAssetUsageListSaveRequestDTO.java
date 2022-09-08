// LINT_TAG FB184102F6E91DFA8A5B3A01E5A34023360C00C8E1EAA10DE1C8E0714E02CC81
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiResultToolUsage;

import java.util.List;

public class RiAssetUsageListSaveRequestDTO extends BaseRequestDTO {
    private List<RiResultToolUsage> riResultToolUsageList;

    public List<RiResultToolUsage> getRiResultToolUsageList() {
        return riResultToolUsageList;
    }

    public void setRiResultToolUsageList(List<RiResultToolUsage> riResultToolUsageList) {
        this.riResultToolUsageList = riResultToolUsageList;
    }
}
