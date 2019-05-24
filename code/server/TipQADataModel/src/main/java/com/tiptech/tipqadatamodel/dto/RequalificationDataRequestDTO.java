// LINT_TAG 92AB42A032EB43671E64292F828C0C21D5A39CB5BC43C2F7D2AED7E1D84D6EAB
package com.tiptech.tipqadatamodel.dto;

public class RequalificationDataRequestDTO extends BaseRequestDTO{
    private String inventoryItemNumber;

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }
}
