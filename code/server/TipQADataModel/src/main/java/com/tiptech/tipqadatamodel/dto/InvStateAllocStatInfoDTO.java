package com.tiptech.tipqadatamodel.dto;

public class InvStateAllocStatInfoDTO {
    private String inventoryStatus;
    private String invStatDescription;
    private String allocationStatus;
    private String allocStatDescription;


    public InvStateAllocStatInfoDTO(){

    }
    public String getInventoryStatus() {
        return inventoryStatus;
    }

    public void setInventoryStatus(String inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
    }

    public String getInvStatDescription() {
        return invStatDescription;
    }

    public void setInvStatDescription(String invStatDescription) {
        this.invStatDescription = invStatDescription;
    }

    public String getAllocationStatus() {
        return allocationStatus;
    }

    public void setAllocationStatus(String allocationStatus) {
        this.allocationStatus = allocationStatus;
    }

    public String getAllocStatDescription() {
        return allocStatDescription;
    }

    public void setAllocStatDescription(String allocStatDescription) {
        this.allocStatDescription = allocStatDescription;
    }

}
