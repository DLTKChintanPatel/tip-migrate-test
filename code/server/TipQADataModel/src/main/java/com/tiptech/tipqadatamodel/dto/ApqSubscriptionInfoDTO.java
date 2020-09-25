// LINT_TAG E6055DEC44E79D1887C8796444F9127B971A7242B9D5979B851FDCE2D1D49FC2
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class ApqSubscriptionInfoDTO {
    private long apqsn;
    private String subscriptionIdent;
    private String loginId;
    private String firstName;
    private String lastName;
    private String deptNum;
    private String deptName;
    private String personnelTitle;
    private String phone;
    private String phoneExtension;
    private String email;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String businessUnit;
    private long apqSubscriptionRelationPk;

    public ApqSubscriptionInfoDTO(Object []item) {
        int index = 0;
        this.apqsn = ((BigDecimal) item[index++]).longValue();
        this.subscriptionIdent = (String) item[index++];
        this.loginId = (String) item[index++];
        this.firstName = (String) item[index++];
        this.lastName = (String) item[index++];
        this.deptNum = (String) item[index++];
        this.deptName = (String) item[index++];
        this.personnelTitle = (String) item[index++];
        this.phone = (String) item[index++];
        this.phoneExtension = (String) item[index++];
        this.email = (String) item[index++];
        this.dateModified = (Date) item[index++];
        this.whoModified = (String) item[index++];
        this.businessUnit = (String) item[index++];
        this.apqSubscriptionRelationPk = ((BigDecimal) item[index++]).longValue();
    }

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
    }

    public String getSubscriptionIdent() {
        return subscriptionIdent;
    }

    public void setSubscriptionIdent(String subscriptionIdent) {
        this.subscriptionIdent = subscriptionIdent;
    }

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

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getApqSubscriptionRelationPk() {
        return apqSubscriptionRelationPk;
    }

    public void setApqSubscriptionRelationPk(long apqSubscriptionRelationPk) {
        this.apqSubscriptionRelationPk = apqSubscriptionRelationPk;
    }
}
