package com.tiptech.tipqaservices.dto;

public class TimeLapseEventAttributesDTO {
    private long rowId;
    private long elementsPk;
    private long elementId;
    private Long warnMinutes;
    private boolean warnPriorToFailure;

    public long getRowId() {
        return rowId;
    }

    public void setRowId(long rowId) {
        this.rowId = rowId;
    }

    public long getElementsPk() {
        return elementsPk;
    }

    public void setElementsPk(long elementsPk) {
        this.elementsPk = elementsPk;
    }

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public Long getWarnMinutes() {
        return warnMinutes;
    }

    public void setWarnMinutes(Long warnMinutes) {
        this.warnMinutes = warnMinutes;
    }

    public boolean isWarnPriorToFailure() {
        return warnPriorToFailure;
    }

    public void setWarnPriorToFailure(boolean warnPriorToFailure) {
        this.warnPriorToFailure = warnPriorToFailure;
    }
}
