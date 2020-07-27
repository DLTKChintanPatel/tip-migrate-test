// LINT_TAG 8411EF0A1F5DBF9E6F45E19DDEE58DC2BA48920076C5171B7F7516668DF235B5
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class ElementSpecificDataDTO extends BaseDTO {
    private long elementId;
    private String isRequired;
    private List<RecordAssetGroupsDTO> recordAssetGroupsGrid;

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

    public List<RecordAssetGroupsDTO> getRecordAssetGroupsGrid() {
        return recordAssetGroupsGrid;
    }

    public void setRecordAssetGroupsGrid(List<RecordAssetGroupsDTO> recordAssetGroupsGrid) {
        this.recordAssetGroupsGrid = recordAssetGroupsGrid;
    }
}
