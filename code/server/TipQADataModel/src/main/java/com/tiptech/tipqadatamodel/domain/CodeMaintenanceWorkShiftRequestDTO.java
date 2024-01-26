// LINT_TAG 5DA0A2BABD8146DADE9F56F80BC16D814DC02761A4B282A56767F8C9E5C4E43
package com.tiptech.tipqadatamodel.domain;

public class CodeMaintenanceWorkShiftRequestDTO {
    
    private String workShiftDesc;
    private String workShift;
    private String rStatus;
    private String businessUnit;
    private boolean includeChild;

    public CodeMaintenanceWorkShiftRequestDTO() {
    }

    public String getWorkShiftDesc() {
        return workShiftDesc;
    }

    public void setWorkShiftDesc(String workShiftDesc) {
        this.workShiftDesc = workShiftDesc;
    }

    public String getWorkShift() {
        return workShift;
    }

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIncludeChild() {
        return includeChild;
    }

    public void setIncludeChild(boolean includeChild) {
        this.includeChild = includeChild;
    }
    
}
