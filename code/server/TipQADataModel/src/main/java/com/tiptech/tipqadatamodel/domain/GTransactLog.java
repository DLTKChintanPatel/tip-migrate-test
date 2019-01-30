// LINT_TAG 7F85CF1B8EB3B6E00CA18234F58AC8A4312CD74B748AFCE7696FC44E4E28B5D7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.sql.Clob;
import java.util.Date;

/**
 *
 * @author mob
 */
public class GTransactLog extends DomainBase {
    
    private long transactId;
    private Date transactDate;
    private String loginId;
    private String businessUnit;
    private Clob request;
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
    
}
