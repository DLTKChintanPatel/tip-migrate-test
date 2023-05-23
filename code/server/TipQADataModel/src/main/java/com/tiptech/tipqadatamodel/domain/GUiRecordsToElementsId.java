package com.tiptech.tipqadatamodel.domain;
import java.io.Serializable;
import java.util.Objects;

public class GUiRecordsToElementsId implements Serializable {

    private long GUiCustomRecordsPk;
    private long GUiElementsPk;
    private String isRequired;
    private String screenName;
    private String isLocked;
    private String canFlowOver;
    private Long gUiElementsRevision;

    public GUiRecordsToElementsId(){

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

    public String getIsRequired() {
        return isRequired;
    }

    public void setIsRequired(String isRequired) {
        this.isRequired = isRequired;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getIsLocked() {
        return isLocked;
    }

    public void setIsLocked(String isLocked) {
        this.isLocked = isLocked;
    }

    public String getCanFlowOver() {
        return canFlowOver;
    }

    public void setCanFlowOver(String canFlowOver) {
        this.canFlowOver = canFlowOver;
    }

    public Long getgUiElementsRevision() {
        return gUiElementsRevision;
    }

    public void setgUiElementsRevision(Long gUiElementsRevision) {
        this.gUiElementsRevision = gUiElementsRevision;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
       GUiRecordsToElementsId that = (GUiRecordsToElementsId) o;
        return GUiCustomRecordsPk == that.GUiCustomRecordsPk && GUiElementsPk == that.GUiElementsPk && isRequired.equals(that.isRequired) && screenName.equals(that.screenName) && isLocked.equals(that.isLocked) && canFlowOver.equals(that.canFlowOver) && java.util.Objects.equals(gUiElementsRevision, that.gUiElementsRevision);
    }

    @Override
    public int hashCode() {
        return Objects.hash(GUiCustomRecordsPk, GUiElementsPk, isRequired, screenName, isLocked, canFlowOver, gUiElementsRevision);
    }
}
