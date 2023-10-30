// LINT_TAG 341067553B86189D254688CD4D2898649F7AD7CB391BEAA807BD680066CC1B12
package com.tiptech.tipqadatamodel.dto;

public class CodeMaintenanceDepartmentListRequestDTO {
    private String deptCode;
    private String deptName;
    private String deptNumber;
    private String rStatus;
    private String businessUnit;
    private boolean includeChild;

    private boolean fromDmViewer;

    public CodeMaintenanceDepartmentListRequestDTO() {
    }

    public String getDeptCode() {
        return deptCode;
    }

    public void setDeptCode(String deptCode) {
        this.deptCode = deptCode;
    }

    public String getDeptName() {
        return deptName;
    }

    public void setDeptName(String deptName) {
        this.deptName = deptName;
    }

    public String getDeptNumber() {
        return deptNumber;
    }

    public void setDeptNumber(String deptNumber) {
        this.deptNumber = deptNumber;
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

    public boolean isFromDmViewer() {
        return fromDmViewer;
    }

    public void setFromDmViewer(boolean fromDmViewer) {
        this.fromDmViewer = fromDmViewer;
    }
    
}
