// LINT_TAG E25B7FA141DBAC4D96B8166F3C6C22E93D3F7460BB7A32A48A6F493A1233019A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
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
    private Boolean disableRStatusFilter;
    private String rStatus;
    private String businessUnit;
    private String statusType;
    private boolean useAllMbuCbu;
    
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

    public Boolean getDisableRStatusFilter() {
        return disableRStatusFilter;
    }

    public void setDisableRStatusFilter(Boolean disableRStatusFilter) {
        this.disableRStatusFilter = disableRStatusFilter;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getStatusType() {
        return statusType;
    }

    public void setStatusType(String statusType) {
        this.statusType = statusType;
    }

    public boolean isUseAllMbuCbu() {
        return useAllMbuCbu;
    }

    public void setUseAllMbuCbu(boolean useAllMbuCbu) {
        this.useAllMbuCbu = useAllMbuCbu;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        return message;
    }
}
