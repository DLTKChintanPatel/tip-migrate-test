// LINT_TAG F2AC7769433AFC37AFAF8574937D01A1AF33345BC7A015D9563A52C4B8EA4C1
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;


public class ImMaterialAllocation {
    private long imMaterialAllocationPk;
    private String workOrder;
    private String inventoryItemNumber;
    private String allocationStatus;
    private String whoModified;
    private Date dateModified;
    private String businessUnit;
    
    ImMaterialAllocation() {
        
    }

    public void setImMaterialAllocationPk(long imMaterialAllocationPk) {
        this.imMaterialAllocationPk = imMaterialAllocationPk;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public void setAllocationStatus(String allocationStatus) {
        this.allocationStatus = allocationStatus;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getImMaterialAllocationPk() {
        return imMaterialAllocationPk;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public String getAllocationStatus() {
        return allocationStatus;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }
}
