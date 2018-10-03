// LINT_TAG 86DE3C9B8E661BB2B5FE4A59C03B3204FBA9E1EE774337ADFC89A491F36B03C9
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
