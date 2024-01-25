// LINT_TAG BDAE633E70A18E19707EBDD353F339CB34A0D7DF1A2294A17AD07E77A3841104
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rs
 */
public class DmSubscriptionDTO {
    private String loginId;
    private String businessUnit;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String subscriptionIdent;
    private String phone;
    private String email;
    private String personnelTitle;
    private String departmentNumber;
    private String departmentName;
    private String firstName;
    private String lastName;
    private long dmsn;
    private long dmSubscriptionRelationPk;

    public DmSubscriptionDTO(String loginId, String businessUnit, Date dateModified, String whoModified, String subscriptionIdent, String phone, String email, String personnelTitle, String departmentNumber, String departmentName) {
        this.loginId = loginId;
        this.businessUnit = businessUnit;
        this.dateModified = dateModified;
        this.whoModified = whoModified;
        this.subscriptionIdent = subscriptionIdent;
        this.phone = phone;
        this.email = email;
        this.personnelTitle = personnelTitle;
        this.departmentNumber = departmentNumber;
        this.departmentName = departmentName;
    }
    
    public DmSubscriptionDTO(Object[] element) {
        this.loginId = (String) element[0];
        this.businessUnit = (String) element[1];
        this.dateModified = (element[2] != null) ? (Date) element[2] : null;
        this.whoModified = (String) element[3];
        this.subscriptionIdent = (String) element[4];
        this.phone = (String) element[5];
        this.email = (String) element[6];
        this.personnelTitle = (String) element[7];
        this.departmentNumber = (String) element[8];
        this.departmentName = (String) element[9];
        this.firstName = (String) element[10];
        this.lastName = (String) element[11];
        this.dmsn = ((BigDecimal)element[12]).longValue();
        this.dmSubscriptionRelationPk = ((BigDecimal)element[13]).longValue();
    }

    public DmSubscriptionDTO() {
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public long getDmSubscriptionRelationPk() {
        return dmSubscriptionRelationPk;
    }

    public void setDmSubscriptionRelationPk(long dmSubscriptionRelationPk) {
        this.dmSubscriptionRelationPk = dmSubscriptionRelationPk;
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

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getSubscriptionIdent() {
        return subscriptionIdent;
    }

    public void setSubscriptionIdent(String subscriptionIdent) {
        this.subscriptionIdent = subscriptionIdent;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPersonnelTitle() {
        return personnelTitle;
    }

    public void setPersonnelTitle(String personnelTitle) {
        this.personnelTitle = personnelTitle;
    }

    public String getDepartmentNumber() {
        return departmentNumber;
    }

    public void setDepartmentNumber(String departmentNumber) {
        this.departmentNumber = departmentNumber;
    }

    public String getDepartmentName() {
        return departmentName;
    }

    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
    }
    
}
