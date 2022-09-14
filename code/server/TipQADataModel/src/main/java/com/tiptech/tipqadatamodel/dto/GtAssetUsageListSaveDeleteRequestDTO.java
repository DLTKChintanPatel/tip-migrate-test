// LINT_TAG 7F71359F835B550B2D6B4F8056658DCEE295DFC636533A56F49E723F6CB22043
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
