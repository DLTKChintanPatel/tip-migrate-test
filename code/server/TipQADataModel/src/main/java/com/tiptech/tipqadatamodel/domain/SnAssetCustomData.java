// LINT_TAG 3178D11C0E3D442EE6E602470BD671298BA7F88AD78D751FC0E8EF0F45A4ABBB
package com.tiptech.tipqadatamodel.domain;

public class SnAssetCustomData extends DomainBase {
    private long snAssetCustomDataPk;
    private long snCustomDataPk;
    private long groupNo;
    private String assetValue;

    public long getSnAssetCustomDataPk() {
        return snAssetCustomDataPk;
    }

    public void setSnAssetCustomDataPk(long snAssetCustomDataPk) {
        this.snAssetCustomDataPk = snAssetCustomDataPk;
    }

    public long getSnCustomDataPk() {
        return snCustomDataPk;
    }

    public void setSnCustomDataPk(long snCustomDataPk) {
        this.snCustomDataPk = snCustomDataPk;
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

}
