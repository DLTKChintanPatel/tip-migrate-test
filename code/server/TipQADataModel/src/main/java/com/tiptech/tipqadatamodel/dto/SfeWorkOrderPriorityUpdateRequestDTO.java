// LINT_TAG 5BD31114D7FD5DF2FCB7C7A80B97D2F47DD0EA5644B7AF12CD02AADC8CF0B258
package com.tiptech.tipqadatamodel.dto;

public class SfeWorkOrderPriorityUpdateRequestDTO {
    private String priority;
    private long prioritySequence;
    private String RStatus;
    private String businessUnit;
    private boolean isNew;

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public long getPrioritySequence() {
        return prioritySequence;
    }

    public void setPrioritySequence(long prioritySequence) {
        this.prioritySequence = prioritySequence;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean getIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
