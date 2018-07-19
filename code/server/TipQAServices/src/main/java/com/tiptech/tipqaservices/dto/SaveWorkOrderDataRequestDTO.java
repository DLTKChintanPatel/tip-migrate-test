/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;

/**
 *
 * @author Anand
 */
public class SaveWorkOrderDataRequestDTO {
    private String businessUnit;
    private boolean workOrderDetailUpdated;
    private boolean isNew;
    private GWorkOrders workOrderRecord;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isWorkOrderDetailUpdated() {
        return workOrderDetailUpdated;
    }

    public void setWorkOrderDetailUpdated(boolean workOrderDetailUpdated) {
        this.workOrderDetailUpdated = workOrderDetailUpdated;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    
    public GWorkOrders getWorkOrderRecord() {
        return workOrderRecord;
    }

    public void setWorkOrderRecord(GWorkOrders workOrderRecord) {
        this.workOrderRecord = workOrderRecord;
    }
    
}
