// LINT_TAG FA4C7141DB366285EFE96AC2A38C159746DC20EF517861336DA0E5993C8BF8C2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.sql.Clob;
import java.util.Date;

/**
 *
 * @author CSD5600
 */
public class GTransactLogRequestDTO extends BaseDTO{
    
    private long transactId;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date transactDate;
    private String fromDate;
    private String toDate;
    private String loginId;
    private String businessUnit; 
    @Lob 
    @Basic(fetch = FetchType.EAGER) 
    @Column(name="REQUEST", columnDefinition="CLOB", nullable=true)
    private Clob request;
    @Lob 
    @Basic(fetch = FetchType.EAGER) 
    @Column(name="RESPONSE", columnDefinition="CLOB", nullable=true)
    private Clob response;
    private String operation;
    private String userType;
    private String sourceKey;

    public long getTransactId() {
        return transactId;
    }

    public void setTransactId(long transactId) {
        this.transactId = transactId;
    }

    public Date getTransactDate() {
        return transactDate;
    }

    public void setTransactDate(Date transactDate) {
        this.transactDate = transactDate;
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

    public Clob getRequest() {
        return request;
    }

    public void setRequest(Clob request) {
        this.request = request;
    }

    public Clob getResponse() {
        return response;
    }

    public void setResponse(Clob response) {
        this.response = response;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public String getUserType() {
        return userType;
    }

    public void setUserType(String userType) {
        this.userType = userType;
    }

    public String getSourceKey() {
        return sourceKey;
    }

    public void setSourceKey(String sourceKey) {
        this.sourceKey = sourceKey;
    }

    public String getFromDate() {
        return fromDate;
    }

    public void setFromDate(String fromDate) {
        this.fromDate = fromDate;
    }

    public String getToDate() {
        return toDate;
    }

    public void setToDate(String toDate) {
        this.toDate = toDate;
    }
    
    
    
}
