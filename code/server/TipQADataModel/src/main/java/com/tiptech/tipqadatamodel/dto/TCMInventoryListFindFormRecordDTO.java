// LINT_TAG 90FCDCBBDD72419D0F1D15FFEBAA1FB4CD2983A23F6E6F8933BA3D80F53B72EA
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
    private String toolNum;
    private String inventoryStatus;
    private String poNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfInventory;

    public TCMInventoryListFindFormRecordDTO() {
    }

    public TCMInventoryListFindFormRecordDTO(String inventoryItemNumber, String lotCode, String container, String toolNum, String inventoryStatus, String poNumber, Date dateOfInventory) {
        this.inventoryItemNumber = inventoryItemNumber;
        this.lotCode = lotCode;
        this.container = container;
        this.toolNum = toolNum;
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

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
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
