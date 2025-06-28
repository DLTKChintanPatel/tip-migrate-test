// LINT_TAG 1AC9515B7988DF454AA3E4C73292D9F1473C4FEA56210273EB0E1A1D91B832DE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;

@AllArgsConstructor
public class StgCustomer extends StgMasterBase {
    private long customerId;
    private String customerNumber;
    private String customerName;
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
