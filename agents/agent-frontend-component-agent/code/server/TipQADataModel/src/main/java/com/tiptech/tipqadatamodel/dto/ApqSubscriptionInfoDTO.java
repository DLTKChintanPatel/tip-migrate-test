// LINT_TAG 5048EA408FEEEFE843DB25B7DF468295D2A005EF4F85E5EA175DF173E8441422
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqSubscriptionRelation;

import java.math.BigDecimal;
import java.util.Date;

public class ApqSubscriptionInfoDTO extends ApqSubscriptionRelation {
    private String firstName;
    private String lastName;
    private String deptNum;
    private String deptName;
    private String personnelTitle;
    private String phone;
    private String phoneExtension;
    private String email;

    public ApqSubscriptionInfoDTO() {
    }

    public ApqSubscriptionInfoDTO(Object []item) {
        int index = 0;
        this.setApqsn(((BigDecimal) item[index++]).longValue());
        this.setSubscriptionIdent((String) item[index++]);
        this.setLoginid((String) item[index++]);
        this.firstName = (String) item[index++];
        this.lastName = (String) item[index++];
        this.deptNum = (String) item[index++];
        this.deptName = (String) item[index++];
        this.personnelTitle = (String) item[index++];
        this.phone = (String) item[index++];
        this.phoneExtension = (String) item[index++];
        this.email = (String) item[index++];
        this.setDateModified((Date) item[index++]);
        this.setWhoModified((String) item[index++]);
        this.setBusinessUnit((String) item[index++]);
        this.setApqSubscriptionRelationPk(((BigDecimal) item[index++]).longValue());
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

    public String getDeptName() {
        return deptName;
    }

    public void setDeptName(String deptName) {
        this.deptName = deptName;
    }

    public String getPersonnelTitle() {
        return personnelTitle;
    }

    public void setPersonnelTitle(String personnelTitle) {
        this.personnelTitle = personnelTitle;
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
}
