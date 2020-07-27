// LINT_TAG 4DAAE7B412F8D1A3BCCD6A16F34B0FB3ED87467FED1011B51EB41DDAB2E6EB33
package com.tiptech.tipqadatamodel.dto;

public class RecordAssetGroupsDTO extends BaseDTO {
    private String groupName;
    private long groupNo;
    private String assetCapture;
    private String isRequired;
    private long rowId;

    public String getGroupName() {
        return groupName;
    }

    public void setGroupName(String groupName) {
        this.groupName = groupName;
    }

    public long getGroupNo() {
        return groupNo;
    }

    public void setGroupNo(long groupNo) {
        this.groupNo = groupNo;
    }

    public String getAssetCapture() {
        return assetCapture;
    }

    public void setAssetCapture(String assetCapture) {
        this.assetCapture = assetCapture;
    }

    public String getIsRequired() {
        return isRequired;
    }

    public void setIsRequired(String isRequired) {
        this.isRequired = isRequired;
    }

    public long getRowId() {
        return rowId;
    }

    public void setRowId(long rowId) {
        this.rowId = rowId;
    }
}
