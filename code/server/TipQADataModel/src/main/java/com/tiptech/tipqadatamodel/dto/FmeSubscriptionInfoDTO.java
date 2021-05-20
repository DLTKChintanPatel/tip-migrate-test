// LINT_TAG CB86434A804F546187FCA3853476E48B45A5E5B51C567E417D10D6196F03B969
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeSubscriptionRelation;

import java.math.BigDecimal;
import java.util.Date;

public class FmeSubscriptionInfoDTO extends FmeSubscriptionRelation {
    private String firstName;
    private String lastName;
    private String deptNum;
    private String deptName;
    private String personnelTitle;
    private String phone;
    private String phoneExtension;
    private String email;

    public FmeSubscriptionInfoDTO() {
    }

    public FmeSubscriptionInfoDTO(Object []item) {
        int index = 0;
        this.setFmesn(((BigDecimal) item[index++]).longValue());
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
        this.setFmeSubscriptionRelationPk(((BigDecimal) item[index++]).longValue());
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
