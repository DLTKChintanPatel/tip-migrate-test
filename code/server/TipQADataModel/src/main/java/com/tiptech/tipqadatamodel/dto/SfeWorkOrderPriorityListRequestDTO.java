// LINT_TAG 70BA311D5EAE25DED6D95B84CE7F0139A78908B9E6304F6DA8AF1B41B2BF1E0
package com.tiptech.tipqadatamodel.dto;

public class SfeWorkOrderPriorityListRequestDTO {
    private String priority;
    private String RStatus;
    private String businessUnit;

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
}
