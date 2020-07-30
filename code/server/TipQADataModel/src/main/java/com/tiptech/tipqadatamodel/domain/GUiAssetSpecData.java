// LINT_TAG 61C7EC678E7152457674C880D01706B509694E19668FD7844F4981DA2097E4C2
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class GUiAssetSpecData extends DomainBase {
    @JsonProperty("GUiCustomRecordsPk")
    private long GUiAssetSepecDataPk;
    @JsonProperty("GUiCustomRecordsPk")
    private long GUiCustomRecordsPk;
    @JsonProperty("GUiElementsId")
    private long GUiElementsId;
    private String screenName;
    private long rowId;
    private long groupNo;
    private String assetValue;
    private String groupName;
    private String isRequired;
    private String whoModified;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateModified;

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

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
}
