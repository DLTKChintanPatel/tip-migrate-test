// LINT_TAG 965E3DA26FA01FDF75461DCD03810727E72E5AB07CC30AE95C4780EBD8859BF6
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiResultToolUsage;

import java.util.List;

public class RiAssetUsageListSaveRequestDTO extends BaseRequestDTO {
    List<RiResultToolUsage> riResultToolUsageList;

    public List<RiResultToolUsage> getRiResultToolUsageList() {
        return riResultToolUsageList;
    }

    public void setRiResultToolUsageList(List<RiResultToolUsage> riResultToolUsageList) {
        this.riResultToolUsageList = riResultToolUsageList;
    }
}
