// LINT_TAG 1AC9515B7988DF454AA3E4C73292D9F1473C4FEA56210273EB0E1A1D91B832DE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@AllArgsConstructor
@Entity
@Table(name = "STG_CUSTOMER")
public class StgCustomer extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CUSTOMER_ID")
    private long customerId;
    @Column(name = "CUSTOMER_NUMBER", nullable = false, length = 30)
    private String customerNumber;
    @Column(name = "CUSTOMER_NAME", nullable = false, length = 80)
    private String customerName;
    @Column(name = "HOST_CUSTOMER_ID", nullable = false, length = 20)
    private String hostCustomerId;

    public StgCustomer() {
    }

    public long getCustomerId() {
        return customerId;
    }

    public void setCustomerId(long customerId) {
        this.customerId = customerId;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getHostCustomerId() {
        return hostCustomerId;
    }

    public void setHostCustomerId(String hostCustomerId) {
        this.hostCustomerId = hostCustomerId;
    }

    @Override
    public String toString() {
        return "StgCustomer{" +
                "customerId=" + customerId +
                ", customerNumber='" + customerNumber + '\'' +
                ", customerName='" + customerName + '\'' +
                ", hostCustomerId='" + hostCustomerId + '\'' +
                '}';
    }
}