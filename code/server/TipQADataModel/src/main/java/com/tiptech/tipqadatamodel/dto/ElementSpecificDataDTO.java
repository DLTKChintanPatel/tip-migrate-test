// LINT_TAG CA47EE4CD59FCC5A9C9C75062F72D5BA3127E672E009F2F99BAD84DDDF3A246C
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GUiAssetSpecData;

import java.util.List;

public class ElementSpecificDataDTO extends BaseDTO {
    private long elementId;
    private String isRequired;
    private String isLocked;
    private String canFlowOver;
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

    public String getIsLocked() {
        return isLocked;
    }

    public void setIsLocked(String isLocked) {
        this.isLocked = isLocked;
    }

    public String getCanFlowOver() {
        return canFlowOver;
    }

    public void setCanFlowOver(String canFlowOver) {
        this.canFlowOver = canFlowOver;
    }
}
