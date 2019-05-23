// LINT_TAG 5B4DFD3A32E8D1155D0C3802A404C519F26C3F4F735CFA44CAEA984500987FF4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

public class TCMInventoryListFindFormRecordDTO extends BaseDTO {
    private String inventoryItemNumber;
    private String lotCode;
    private String container;
    private String toolNumber;
    private String inventoryStatus;
    private String poNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfInventory;

    public TCMInventoryListFindFormRecordDTO() {
    }

    public TCMInventoryListFindFormRecordDTO(String inventoryItemNumber, String lotCode, String container, String toolNumber, String inventoryStatus, String poNumber, Date dateOfInventory) {
        this.inventoryItemNumber = inventoryItemNumber;
        this.lotCode = lotCode;
        this.container = container;
        this.toolNumber = toolNumber;
        this.inventoryStatus = inventoryStatus;
        this.poNumber = poNumber;
        this.dateOfInventory = dateOfInventory;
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
}
