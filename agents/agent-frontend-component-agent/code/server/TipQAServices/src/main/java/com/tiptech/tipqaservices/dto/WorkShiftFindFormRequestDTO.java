// LINT_TAG 37F86275E31946BB773E9A7CCDD5991804D3925203C121CECCA4C1D1719A4751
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
