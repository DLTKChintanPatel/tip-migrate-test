// LINT_TAG 2365BF4DA5775BCBA5C2B5416C64570BD9BA2115B68CDEFD01586AED88EA651F
package com.tiptech.tipqadatamodel.domain;


import lombok.AllArgsConstructor;

@AllArgsConstructor
public class StgDepartment extends StgMasterBase {
    private long departmentId;
    private String deptCode;
    private String deptNumber;
    private String deptName;

    public StgDepartment() {
    }

    public long getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(long departmentId) {
        this.departmentId = departmentId;
    }

    public String getDeptCode() {
        return deptCode;
    }

    public void setDeptCode(String deptCode) {
        this.deptCode = deptCode;
    }

    public String getDeptNumber() {
        return deptNumber;
    }

    public void setDeptNumber(String deptNumber) {
        this.deptNumber = deptNumber;
    }

    public String getDeptName() {
        return deptName;
    }

    public void setDeptName(String deptName) {
        this.deptName = deptName;
    }

    @Override
    public String toString() {
        return "StgDepartment{" +
                "departmentId=" + departmentId +
                ", deptCode='" + deptCode + '\'' +
                ", deptNumber='" + deptNumber + '\'' +
                ", deptName='" + deptName + '\'' +
                '}';
    }
}
