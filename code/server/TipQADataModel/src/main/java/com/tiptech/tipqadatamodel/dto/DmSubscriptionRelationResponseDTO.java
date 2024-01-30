// LINT_TAG ABB490A659E57F3CC99461070592FACA5BF0CCD2FEAED23A19A42FDB375427C4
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
 * @author CSD5597
 */
public class DmSubscriptionRelationResponseDTO {
    
   
    private BigDecimal dmsn;
    private String loginid;
    private String businessUnit;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String subscriptionIdent;
    private BigDecimal dmSubscriptionRelationPk;
    private String firstName;
    private String lastName;
    private String phoneNum;
    private String email;
    private String title;
    private BigDecimal deptNum;
    private String deptname;
   
   
   
    public DmSubscriptionRelationResponseDTO(Object[] element) {
        this.dmsn = (BigDecimal) element[0];
        this.loginid = (String) element[1];
        this.businessUnit = (String) element[2];
        this.dateModified = (element[3] != null) ? (Date) element[3] : null;
        this.whoModified = (String) element[4];
        this.subscriptionIdent = (String) element[5];
        this.dmSubscriptionRelationPk = (BigDecimal) element[6];
        this.firstName = (String) element[7];
        this.lastName = (String) element[8];
        this.phoneNum = (String) element[9];
        this.email = (String) element[10];
        this.title = (String) element[11];
        this.deptNum = (BigDecimal) element[12];
        this.deptname = (String) element[13];
        

    }
    
    
    public BigDecimal getDmsn() {
        return dmsn;
    }

    public void setDmsn(BigDecimal dmsn) {
        this.dmsn = dmsn;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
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

     public BigDecimal getDmSubscriptionRelationPk() {
        return dmSubscriptionRelationPk;
    }

    public void setDmSubscriptionRelationPk(BigDecimal dmSubscriptionRelationPk) {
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

    public BigDecimal getDeptNum() {
        return deptNum;
    }

    public void setDeptNum(BigDecimal deptNum) {
        this.deptNum = deptNum;
    }

    public String getDeptname() {
        return deptname;
    }

    public void setDeptname(String deptname) {
        this.deptname = deptname;
    }

    public String getPhoneNum() {
        return phoneNum;
    }

    public void setPhoneNum(String phoneNum) {
        this.phoneNum = phoneNum;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

}
