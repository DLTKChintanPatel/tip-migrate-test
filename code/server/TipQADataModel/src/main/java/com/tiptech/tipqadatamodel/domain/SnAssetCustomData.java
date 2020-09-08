// LINT_TAG 63D73F179D99164239F675440276224BE0FBD2840D58E2F267B0C860DC40AEF1
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class SnAssetCustomData extends DomainBase {
    private long snAssetCustomDataPk;
    private long snCustomDataPk;
    private long groupNo;
    private String assetValue;
    private String whoModified;
    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date dateModified;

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
