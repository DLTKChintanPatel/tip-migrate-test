// LINT_TAG 2365BF4DA5775BCBA5C2B5416C64570BD9BA2115B68CDEFD01586AED88EA651F
package com.tiptech.tipqadatamodel.domain;


import lombok.AllArgsConstructor;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@AllArgsConstructor
@Entity
@Table(name = "STG_DEPARTMENT")
public class StgDepartment extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "DEPARTMENT_ID")
    private long departmentId;
    @Column(name = "DEPT_CODE", nullable = false, length = 20)
    private String deptCode;
    @Column(name = "DEPT_NUMBER", nullable = false, length = 20)
    private String deptNumber;
    @Column(name = "DEPT_NAME", length = 20)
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