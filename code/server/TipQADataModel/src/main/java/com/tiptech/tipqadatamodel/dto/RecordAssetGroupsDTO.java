// LINT_TAG FD137412E20CC1D44B47B70FD939177C2BAAEE165C49DA8F2F09E2AB184B92CF
package com.tiptech.tipqadatamodel.dto;

public class RecordAssetGroupsDTO extends BaseDTO {
    private String groupName;
    private long groupNo;
    private String assetValue;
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

    public String getAssetValue() {
        return assetValue;
    }

    public void setAssetValue(String assetValue) {
        this.assetValue = assetValue;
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
