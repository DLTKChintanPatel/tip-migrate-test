// LINT_TAG 511FD8CFCEB49CC603558A9A5A8D376A205853EBB27F883C26C3A0F0952D369B
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_UI_ASSET_SPEC_DATA")
public class GUiAssetSpecData extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_UI_ASSET_SPEC_DATA_PK")
    private long GUiAssetSepecDataPk;
    @JsonProperty("guiCustomRecordsPk")
    @Column(name = "G_UI_CUSTOM_RECORDS_PK", nullable = false)
    private long GUiCustomRecordsPk;
    @JsonProperty("GUiElementsId")
    @Column(name = "G_UI_ELEMENTS_ID", nullable = false)
    private long GUiElementsId;
    @Column(name = "SCREEN_NAME", nullable = false, length = 80)
    private String screenName;
    @Column(name = "ROW_ID", nullable = false)
    private long rowId;
    @Column(name = "GROUP_NO", nullable = false)
    private long groupNo;
    @Column(name = "ASSET_VALUE", length = 80)
    private String assetValue;
    @Column(name = "GROUP_NAME", nullable = false, length = 80)
    private String groupName;
    @Column(name = "IS_REQUIRED", nullable = false, length = 1)
    private String isRequired;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED")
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