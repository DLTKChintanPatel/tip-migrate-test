// LINT_TAG 1E20A869F8086350CD1DC3BA6691EACB9D49447B805025F7780E86A49755621B
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GUiAssetSpecData;

import java.util.List;

public class ElementSpecificDataDTO extends BaseDTO {
    private long elementId;
    private String isRequired;
    private String isLocked;
    private String canFlowOver;
    private List<GUiAssetSpecData> recordAssetGroupsGrid;
    private String canPrint;
    private String segmentLabel;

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

    public String getCanPrint() {
        return canPrint;
    }

    public void setCanPrint(String canPrint) {
        this.canPrint = canPrint;
    }

    public String getSegmentLabel() {
        return segmentLabel;
    }

    public void setSegmentLabel(String segmentLabel) {
        this.segmentLabel = segmentLabel;
    }
}
