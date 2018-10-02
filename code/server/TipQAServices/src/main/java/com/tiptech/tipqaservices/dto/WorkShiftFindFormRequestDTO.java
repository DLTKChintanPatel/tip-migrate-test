// LINT_TAG B014C3FDC70472175CF51FC0F45CBB3C18A7151555486ED03FDCD87E5B8F13E7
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
