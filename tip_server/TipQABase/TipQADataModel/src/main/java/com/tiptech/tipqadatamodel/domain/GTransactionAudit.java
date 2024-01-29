/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class GTransactionAudit implements java.io.Serializable {
    private long transactionSN;
    private String loginId;
    private String applicationId;
    private String businessUnit;
    private String transactionType;
    private long transactionQuantity;
    private Date transactionDate;
    private String machine;
    private String serverName;

    public GTransactionAudit() {
    }

    public GTransactionAudit(long transactionSN, String businessUnit) {
        this.transactionSN = transactionSN;
        this.businessUnit = businessUnit;
    }

    public GTransactionAudit(long transactionSN, String loginId, String applicationId, String businessUnit, String transactionType, long transactionQuantity, Date transactionDate, String machine, String serverName) {
        this.transactionSN = transactionSN;
        this.loginId = loginId;
        this.applicationId = applicationId;
        this.businessUnit = businessUnit;
        this.transactionType = transactionType;
        this.transactionQuantity = transactionQuantity;
        this.transactionDate = transactionDate;
        this.machine = machine;
        this.serverName = serverName;
    }


    public long getTransactionSN() {
        return transactionSN;
    }

    public void setTransactionSN(long transactionSN) {
        this.transactionSN = transactionSN;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getApplicationId() {
        return applicationId;
    }

    public void setApplicationId(String applicationId) {
        this.applicationId = applicationId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public long getTransactionQuantity() {
        return transactionQuantity;
    }

    public void setTransactionQuantity(long transactionQuantity) {
        this.transactionQuantity = transactionQuantity;
    }

    public Date getTransactionDate() {
        return transactionDate;
    }

    public void setTransactionDate(Date transactionDate) {
        this.transactionDate = transactionDate;
    }

    public String getMachine() {
        return machine;
    }

    public void setMachine(String machine) {
        this.machine = machine;
    }

    public String getServerName() {
        return serverName;
    }

    public void setServerName(String serverName) {
        if (serverName != null && serverName.length() > 30) {
            this.serverName = serverName.substring(0, 30);
        } else {
            this.serverName = serverName;
        }
    }
    
    
    
}
