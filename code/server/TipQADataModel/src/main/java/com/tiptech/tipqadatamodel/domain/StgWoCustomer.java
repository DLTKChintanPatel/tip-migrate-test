// LINT_TAG 7E6FEBBE1654E71BB3A77C5E456BE5AB88B3E8C472982FECA1A7ACF7D0A9508B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;

@AllArgsConstructor
public class StgWoCustomer extends StgMasterBase {
    private long workOrderCustomerId;
    private String workOrder;
    private String customerId;

    public StgWoCustomer() {
    }

    public long getWorkOrderCustomerId() {
        return workOrderCustomerId;
    }

    public void setWorkOrderCustomerId(long workOrderCustomerId) {
        this.workOrderCustomerId = workOrderCustomerId;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getCustomerId() {
        return customerId;
    }

    public void setCustomerId(String customerId) {
        this.customerId = customerId;
    }

    @Override
    public String toString() {
        return "StgWoCustomer{" +
                "workOrderCustomerId=" + workOrderCustomerId +
                ", workOrder='" + workOrder + '\'' +
                ", customerId='" + customerId + '\'' +
                '}';
    }
}
