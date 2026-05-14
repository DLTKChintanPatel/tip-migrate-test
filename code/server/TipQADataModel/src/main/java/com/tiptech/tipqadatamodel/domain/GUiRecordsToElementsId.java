package com.tiptech.tipqadatamodel.domain;
import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GUiRecordsToElementsId implements Serializable {

    @Column(name = "G_UI_CUSTOM_RECORDS_PK", nullable = false)
    private long GUiCustomRecordsPk;
    @Column(name = "G_UI_ELEMENTS_PK", nullable = false)
    private long GUiElementsPk;
    @Column(name = "SCREEN_NAME", nullable = false, length = 80)
    private String screenName;

    public GUiRecordsToElementsId(){

    }

    public GUiRecordsToElementsId(long GUiCustomRecordsPk, long GUiElementsPk, String screenName) {
        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
        this.GUiElementsPk = GUiElementsPk;
        this.screenName = screenName;
    }

    public long getGUiCustomRecordsPk() {
        return GUiCustomRecordsPk;
    }

    public void setGUiCustomRecordsPk(long GUiCustomRecordsPk) {
        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
    }

    public long getGUiElementsPk() {
        return GUiElementsPk;
    }

    public void setGUiElementsPk(long GUiElementsPk) {
        this.GUiElementsPk = GUiElementsPk;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        GUiRecordsToElementsId that = (GUiRecordsToElementsId) o;
        return GUiCustomRecordsPk == that.GUiCustomRecordsPk && GUiElementsPk == that.GUiElementsPk && screenName.equals(that.screenName);
    }

    @Override
    public int hashCode() {
        return Objects.hash(GUiCustomRecordsPk, GUiElementsPk, screenName);
    }
}