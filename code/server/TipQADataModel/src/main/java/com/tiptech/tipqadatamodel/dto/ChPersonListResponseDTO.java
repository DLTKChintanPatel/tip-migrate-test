// LINT_TAG 473859A1B9C2F1C8B0E5B66AAEE31A0F5E50CC1BB8F29E2E3ACB586872C0D912
package com.tiptech.tipqadatamodel.dto;

public class ChPersonListResponseDTO {

    private String loginid;
    private String firstname;
    private String lastname;
    private String deptCode;
    private String deptNumber;
    private String deptName;
    private String phone;
    private String businessUnit;

    public ChPersonListResponseDTO(Object[] element) {
        this.deptNumber = (String) element[0];
        this.deptCode = (String) element[1];
        this.deptName = (String) element[2];
        this.loginid = (String) element[3];
        this.firstname = (String) element[4];
        this.lastname = (String) element[5];
        this.phone = (String) element[6];
        this.businessUnit = (String) element[7];
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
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

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
