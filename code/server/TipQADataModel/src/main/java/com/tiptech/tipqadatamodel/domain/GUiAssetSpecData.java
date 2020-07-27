// LINT_TAG 7DAC6600C6A9726582B7A8E1F027E43D1825E95205477B1F9876B3B4F7E4BC1
package com.tiptech.tipqadatamodel.domain;

public class GUiAssetSpecData extends DomainBase {
    private long GUiAssetSepecDataPk;
    private long GUiCustomRecordsPk;
    private long GUiElementsId;
    private String screenName;
    private long rowId;
    private long groupNo;
    private String assetValue;
    private String groupName;
    private String isRequired;

    public long getGUiAssetSepecDataPk() {
        return GUiAssetSepecDataPk;
    }

    public void setGUiAssetSepecDataPk(long GUiAssetSepecDataPk) {
        this.GUiAssetSepecDataPk = GUiAssetSepecDataPk;
    }

    public long getGUiCustomRecordsPk() {
        return GUiCustomRecordsPk;
    }

    public void setGUiCustomRecordsPk(long GUiCustomRecordsPk) {
        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
    }

    public long getGUiElementsId() {
        return GUiElementsId;
    }

    public void setGUiElementsId(long GUiElementsId) {
        this.GUiElementsId = GUiElementsId;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public long getRowId() {
        return rowId;
    }

    public void setRowId(long rowId) {
        this.rowId = rowId;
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

    public String getGroupName() {
        return groupName;
    }

    public void setGroupName(String groupName) {
        this.groupName = groupName;
    }

    public String getIsRequired() {
        return isRequired;
    }

    public void setIsRequired(String isRequired) {
        this.isRequired = isRequired;
    }
}
