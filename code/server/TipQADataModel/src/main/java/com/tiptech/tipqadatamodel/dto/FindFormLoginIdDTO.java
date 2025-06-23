// LINT_TAG 3B28967C0696C351C4B0CC5DB89C765B615F16278978CC02B99DD6533FE177BC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class FindFormLoginIdDTO {
    private String loginId;
    private String firstName;
    private String lastName;
    private String deptNum;
    private String inspStamp;
    private String phone;
    private String phoneExtension;
    private String email;
    private String partBuyer;
    private String partPlanner;
    private String businessUnit;
    private String workShift;
    private String personnelTitle;
    private String departmentName;
    private String receiveRiEmail;
    private Long totalCount;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getDeptNum() {
        return deptNum;
    }

    public void setDeptNum(String deptNum) {
        this.deptNum = deptNum;
    }

    public String getInspStamp() {
        return inspStamp;
    }

    public void setInspStamp(String inspStamp) {
        this.inspStamp = inspStamp;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getPhoneExtension() {
        return phoneExtension;
    }

    public void setPhoneExtension(String phoneExtension) {
        this.phoneExtension = phoneExtension;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWorkShift() {
        return workShift;
    }

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public String getPersonnelTitle() {
        return personnelTitle;
    }

    public void setPersonnelTitle(String personnelTitle) {
        this.personnelTitle = personnelTitle;
    }

    public String getDepartmentName() {
        return departmentName;
    }

    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
    }

    public String getReceiveRiEmail() {
        return receiveRiEmail;
    }

    public void setReceiveRiEmail(String receiveRiEmail) {
        this.receiveRiEmail = receiveRiEmail;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }

    @Override
    public String toString() {
        return "FindFormLoginIdDTO{" + "loginId=" + loginId + ", firstName=" + firstName + ", lastName=" + lastName + ", deptNum=" + deptNum + ", inspStamp=" + inspStamp + ", phone=" + phone + ", phoneExtension=" + phoneExtension + ", email=" + email + ", partBuyer=" + partBuyer + ", partPlanner=" + partPlanner + ", businessUnit=" + businessUnit + ", workShift=" + workShift + ", personnelTitle=" + personnelTitle + ", departmentName=" + departmentName + '}';
    }
    
}
