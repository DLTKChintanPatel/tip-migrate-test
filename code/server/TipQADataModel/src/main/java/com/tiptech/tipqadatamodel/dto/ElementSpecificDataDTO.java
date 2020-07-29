// LINT_TAG 299D9BC9D13D4FF8575632A2E2CADC2E4A4299CC8F6D42BF3265F93232375BD2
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
