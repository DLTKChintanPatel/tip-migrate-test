// LINT_TAG D07D617C1A84A1B0320744879ACF971B6D702FC28C92BE8281467C8B334EB65D
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GUiAssetSpecData;

import java.util.List;

public class ElementSpecificDataDTO extends BaseDTO {
    private long elementId;
    private String isRequired;
    private List<GUiAssetSpecData> recordAssetGroupsGrid;

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public String getIsRequired() {
        return isRequired;
    }

    public void setIsRequired(String isRequired) {
        this.isRequired = isRequired;
    }

    public List<GUiAssetSpecData> getRecordAssetGroupsGrid() {
        return recordAssetGroupsGrid;
    }

    public void setRecordAssetGroupsGrid(List<GUiAssetSpecData> recordAssetGroupsGrid) {
        this.recordAssetGroupsGrid = recordAssetGroupsGrid;
    }
}
