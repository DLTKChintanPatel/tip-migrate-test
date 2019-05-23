// LINT_TAG 4594DC17EB148F5B6A7A45B10368219515CB4E7FF034AFEC3952902C1910AAA9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class TCMInventoryFindFormQueryRequestDTO extends RequestDTO {
    private String inventoryItemNumber;
    private String lotCode;
    private String container;
    private String toolNumber;
    private String inventoryStatus;
    private String poNumber;
    private Date dateOfInventory;
    
    public TCMInventoryFindFormQueryRequestDTO() {
    
    }
    
    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getContainer() {
        return container;
    }

    public void setContainer(String container) {
        this.container = container;
    }

    public String getToolNumber() {
        return toolNumber;
    }

    public void setToolNumber(String toolNumber) {
        this.toolNumber = toolNumber;
    }

    public String getInventoryStatus() {
        return inventoryStatus;
    }

    public void setInventoryStatus(String inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Date getDateOfInventory() {
        return dateOfInventory;
    }

    public void setDateOfInventory(Date dateOfInventory) {
        this.dateOfInventory = dateOfInventory;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        return message;
    }
}
