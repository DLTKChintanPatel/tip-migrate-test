// LINT_TAG FA99A47B9A91083C174BEBD70FC514A046A5FF3BADF66FA73CFDAEC011A2EC18
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import java.util.Map;
import java.util.Set;

public class TCMInventoryFindFormQueryRequestDTO extends RequestDTO {
    private String inventoryItemNumber;
    private String lotCode;
    private String container;
    private String toolNum;
    private String inventoryStatus;
    private String poNumber;
    private Date dateOfInventory;
    private String workOrder;
    private String receiverNumber;
    private String partNumber;
    Map<String, Set<String>> supplierSiteCodeMap;
    
    public TCMInventoryFindFormQueryRequestDTO() {
    
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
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
    
    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        return message;
    }
}
