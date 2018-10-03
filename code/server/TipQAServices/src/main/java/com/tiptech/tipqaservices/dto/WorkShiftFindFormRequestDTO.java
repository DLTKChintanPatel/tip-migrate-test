// LINT_TAG 97EC7A41B7AE599244D5D4CA3C05B841761A53ADA3E43D4D296C77DE58948E18
package com.tiptech.tipqaservices.dto;


public class WorkShiftFindFormRequestDTO {
    private String workShift;
    private String workShiftDesc;
    private String businessUnit;

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public void setWorkShiftDesc(String workShiftDesc) {
        this.workShiftDesc = workShiftDesc;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWorkShift() {
        return workShift;
    }

    public String getWorkShiftDesc() {
        return workShiftDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }
}
