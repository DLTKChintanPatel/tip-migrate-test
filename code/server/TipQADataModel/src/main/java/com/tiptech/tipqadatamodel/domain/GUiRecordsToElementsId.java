package com.tiptech.tipqadatamodel.domain;
import java.io.Serializable;
import java.util.Objects;

public class GUiRecordsToElementsId implements Serializable {

    private long GUiCustomRecordsPk;
    private long GUiElementsPk;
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
