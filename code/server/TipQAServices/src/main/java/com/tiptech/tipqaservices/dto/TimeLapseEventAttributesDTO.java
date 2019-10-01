// LINT_TAG 324C8910105583DD0BD66894205CF5876221D6AE2CE3C30A2C46AD5A7A1B2A31
package com.tiptech.tipqaservices.dto;

public class TimeLapseEventAttributesDTO {
    private long rowId;
    private long elementsPk;
    private long elementId;
    private Long warnMinutes;
    private boolean warnPriorToFailure;
    private Long minDuration;
    private Long maxDuration;

    public Long getMinDuration() {
        return minDuration;
    }

    public void setMinDuration(Long minDuration) {
        this.minDuration = minDuration;
    }

    public Long getMaxDuration() {
        return maxDuration;
    }

    public void setMaxDuration(Long maxDuration) {
        this.maxDuration = maxDuration;
    }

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
