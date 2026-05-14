// LINT_TAG D89110109797E51C28A87DC92D04D1C4705F5878F0FD057847493B5E279FAB3A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Dhaivat
 */
@Entity
@Table(name = "G_TRANSACTION_AUDIT")
public class GTransactionAudit extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TRANSACTION_SN")
    private long transactionSN;
    @Column(name = "LOGINID", nullable = false, length = 8)
    private String loginId;
    @Column(name = "APPLICATION_ID", nullable = false, length = 20)
    private String applicationId;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "TRANSACTION_TYPE", nullable = false, length = 20)
    private String transactionType;
    @Column(name = "TRANSACTION_QUANTITY", nullable = false)
    private long transactionQuantity;
    @Column(name = "TRANSACTION_DATE", nullable = false, length = 7)
    private Date transactionDate;
    @Column(name = "MACHINE", length = 64)
    private String machine;
    @Column(name = "SERVER_NAME", length = 30)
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
        this.serverName = serverName;
    }
    
    
    
}