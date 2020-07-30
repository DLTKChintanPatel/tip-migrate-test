// LINT_TAG 85935AE21ED0155735D83330B13D73C163F474D8FE5C5F14455486F7EA5CA132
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
