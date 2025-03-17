/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class PersonnelIdResponseDTO {
    private String personnelId;
    private String loginId;
    private String firstname;
    private String lastname;
    private String deptNum;
    private String supervisor;
    private String jobCode;
    private long pisn;
    private String firstInitial;
    private String phone;
    private String inspStampId;
    private String workShift;
    private String instructor;
    private String instructorType;
    private String supplier;
    private String businessUnit;
    private String email;
    private long tmPersonnelPk;
    private long tmPersonnelBumPk;
    private String loginIdAlias;
    private String allowBuAccess;

    public PersonnelIdResponseDTO(Object[] element) {
        this.personnelId = (String)element[0];
        this.loginId = (String)element[1];
        this.firstname = (String)element[2];
        this.lastname = (String)element[3];
        this.deptNum = (String)element[4];
        this.supervisor = (String)element[5];
        this.jobCode = (String)element[6];
        this.pisn = ((Number)element[7]).longValue();
        this.firstInitial = (String)element[8];
        this.phone = (String)element[9];
        this.inspStampId = (String)element[10];
        this.workShift = (String)element[11];
        this.instructor = (String)element[12];
        this.instructorType = (String)element[13];
        this.supplier = (String)element[14];
        this.businessUnit = (String)element[15];
        this.email = (String)element[16];
        this.tmPersonnelPk = ((Number)element[17]).longValue();
        this.tmPersonnelBumPk = ((Number)element[18]).longValue();
        this.loginIdAlias = (String) element[19];
        this.allowBuAccess = (String) element[20];
    }
    
    

    public String getPersonnelId() {
        return personnelId;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getFirstname() {
        return firstname;
    }

    public void setFirstName(String firstname) {
        this.firstname = firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public String getDeptNum() {
        return deptNum;
    }

    public void setDeptNum(String deptNum) {
        this.deptNum = deptNum;
    }

    public String getSupervisor() {
        return supervisor;
    }

    public void setSupervisor(String supervisor) {
        this.supervisor = supervisor;
    }

    public String getJobCode() {
        return jobCode;
    }

    public void setJobCode(String jobCode) {
        this.jobCode = jobCode;
    }

    public long getPisn() {
        return pisn;
    }

    public void setPisn(long pisn) {
        this.pisn = pisn;
    }

    public String getFirstInitial() {
        return firstInitial;
    }

    public void setFirstInitial(String firstInitial) {
        this.firstInitial = firstInitial;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getInspStampId() {
        return inspStampId;
    }

    public void setInspStampId(String inspStampId) {
        this.inspStampId = inspStampId;
    }

    public String getWorkShift() {
        return workShift;
    }

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public String getInstructor() {
        return instructor;
    }

    public void setInstructor(String instructor) {
        this.instructor = instructor;
    }

    public String getInstructorType() {
        return instructorType;
    }

    public void setInstructorType(String instructorType) {
        this.instructorType = instructorType;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public long getTmPersonnelPk() {
        return tmPersonnelPk;
    }

    public void setTmPersonnelPk(long tmPersonnelPk) {
        this.tmPersonnelPk = tmPersonnelPk;
    }

    public long getTmPersonnelBumPk() {
        return tmPersonnelBumPk;
    }

    public void setTmPersonnelBumPk(long tmPersonnelBumPk) {
        this.tmPersonnelBumPk = tmPersonnelBumPk;
    }


    public String getLoginIdAlias() {
        return loginIdAlias;
    }

    public void setLoginIdAlias(String loginIdAlias) {
        this.loginIdAlias = loginIdAlias;
    }

    public String getAllowBuAccess() {
        return allowBuAccess;
    }

    public void setAllowBuAccess(String allowBuAccess) {
        this.allowBuAccess = allowBuAccess;
    }
}
