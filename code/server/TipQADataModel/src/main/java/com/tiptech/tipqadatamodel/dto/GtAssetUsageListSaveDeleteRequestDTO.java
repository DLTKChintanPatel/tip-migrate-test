// LINT_TAG 26710E04149761EECF4F0B432CCB8FA7D66E3141DC3EA9E19E1EFA17B6B91019
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtResultToolUsage;

import java.util.List;

public class GtAssetUsageListSaveDeleteRequestDTO extends BaseRequestDTO{
    private List<GtResultToolUsage> gtResultToolUsageList;

    public List<GtResultToolUsage> getGtResultToolUsageList() {
        return gtResultToolUsageList;
    }

    public void setGtResultToolUsageList(List<GtResultToolUsage> gtResultToolUsageList) {
        this.gtResultToolUsageList = gtResultToolUsageList;
    }
}
