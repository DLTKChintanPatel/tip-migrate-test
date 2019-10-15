// LINT_TAG 7DEB58387EB1CF7DD19F0F3F8145163D4F31F13BD0A1B53C3EED21352094E189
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
