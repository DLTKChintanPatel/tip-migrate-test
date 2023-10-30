package com.tiptech.tipqaservices.dto;// LINT_TAG 91A8CF8AF21FE48AF58D179288A2263CB6A1FF7A1D93FD18EA193027EA32A40B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateGWorkOrdersPickListRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateLotTransactionRecordRequestDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.math.BigDecimal;
import java.util.List;

/**
 *
 * @author selva
 */
public class TransactOrReturnMaterialRequestDTO extends BaseRequestDTO {
    private String businessUnit;
    private String transactionType;

    private String lowerLevelPartNumber;
    private BigDecimal lowerLevelQuantity;
    private Long lowerLevelStepOrder;
    private BigDecimal lowerLevelIssuedQuantity;
    private String lowerLevelInventoryItemNumber;
    private String lowerLevelLotCode;
    private String lowerLevelSerialNumber;
    private String lowerLevelRefDesignator;

    private String upperLevelInventoryItemNumber;
    private String upperLevelSerialNumber;
    private String upperLevelPartNumber;
    private String upperLevelWorkOrder;
    private String upperLevelLotCode;
    private String upperLevelQuantity;

    private String warehouse;
    private String row;
    private String bin;
    private Long projectId;
    private Long taskId;
    private String rack;
    private String subinventory;
    private String locatorId;
    private String locator;
    private String planningGroup;
    private String transactedBy;
    private String llComponentBomConfigId;
    private boolean bypassTransactionStatusNotOut;
    private String serialNumberToTransact;
    private String lotCodeToTransact;
    private String reasonCode;
    private boolean bypassOverConsumptionValidation;

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public String getLowerLevelPartNumber() {
        return lowerLevelPartNumber;
    }

    public void setLowerLevelPartNumber(String lowerLevelPartNumber) {
        this.lowerLevelPartNumber = lowerLevelPartNumber;
    }

    public BigDecimal getLowerLevelQuantity() {
        return lowerLevelQuantity;
    }

    public void setLowerLevelQuantity(BigDecimal lowerLevelQuantity) {
        this.lowerLevelQuantity = lowerLevelQuantity;
    }

    public Long getLowerLevelStepOrder() {
        return lowerLevelStepOrder;
    }

    public void setLowerLevelStepOrder(Long lowerLevelStepOrder) {
        this.lowerLevelStepOrder = lowerLevelStepOrder;
    }

    public BigDecimal getLowerLevelIssuedQuantity() {
        return lowerLevelIssuedQuantity;
    }

    public void setLowerLevelIssuedQuantity(BigDecimal lowerLevelIssuedQuantity) {
        this.lowerLevelIssuedQuantity = lowerLevelIssuedQuantity;
    }

    public String getLowerLevelInventoryItemNumber() {
        return lowerLevelInventoryItemNumber;
    }

    public void setLowerLevelInventoryItemNumber(String lowerLevelInventoryItemNumber) {
        this.lowerLevelInventoryItemNumber = lowerLevelInventoryItemNumber;
    }

    public String getLowerLevelLotCode() {
        return lowerLevelLotCode;
    }

    public void setLowerLevelLotCode(String lowerLevelLotCode) {
        this.lowerLevelLotCode = lowerLevelLotCode;
    }

    public String getLowerLevelSerialNumber() {
        return lowerLevelSerialNumber;
    }

    public void setLowerLevelSerialNumber(String lowerLevelSerialNumber) {
        this.lowerLevelSerialNumber = lowerLevelSerialNumber;
    }

    public String getLowerLevelRefDesignator() {
        return lowerLevelRefDesignator;
    }

    public void setLowerLevelRefDesignator(String lowerLevelRefDesignator) {
        this.lowerLevelRefDesignator = lowerLevelRefDesignator;
    }

    public String getUpperLevelInventoryItemNumber() {
        return upperLevelInventoryItemNumber;
    }

    public void setUpperLevelInventoryItemNumber(String upperLevelInventoryItemNumber) {
        this.upperLevelInventoryItemNumber = upperLevelInventoryItemNumber;
    }

    public String getUpperLevelSerialNumber() {
        return upperLevelSerialNumber;
    }

    public void setUpperLevelSerialNumber(String upperLevelSerialNumber) {
        this.upperLevelSerialNumber = upperLevelSerialNumber;
    }

    public String getUpperLevelPartNumber() {
        return upperLevelPartNumber;
    }

    public void setUpperLevelPartNumber(String upperLevelPartNumber) {
        this.upperLevelPartNumber = upperLevelPartNumber;
    }

    public String getUpperLevelWorkOrder() {
        return upperLevelWorkOrder;
    }

    public void setUpperLevelWorkOrder(String upperLevelWorkOrder) {
        this.upperLevelWorkOrder = upperLevelWorkOrder;
    }

    public String getUpperLevelLotCode() {
        return upperLevelLotCode;
    }

    public void setUpperLevelLotCode(String upperLevelLotCode) {
        this.upperLevelLotCode = upperLevelLotCode;
    }

    public String getUpperLevelQuantity() {
        return upperLevelQuantity;
    }

    public void setUpperLevelQuantity(String upperLevelQuantity) {
        this.upperLevelQuantity = upperLevelQuantity;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getRow() {
        return row;
    }

    public void setRow(String row) {
        this.row = row;
    }

    public String getBin() {
        return bin;
    }

    public void setBin(String bin) {
        this.bin = bin;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public Long getTaskId() {
        return taskId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public String getRack() {
        return rack;
    }

    public void setRack(String rack) {
        this.rack = rack;
    }

    public String getSubinventory() {
        return subinventory;
    }

    public void setSubinventory(String subinventory) {
        this.subinventory = subinventory;
    }

    public String getLocatorId() {
        return locatorId;
    }

    public void setLocatorId(String locatorId) {
        this.locatorId = locatorId;
    }

    public String getLocator() {
        return locator;
    }

    public void setLocator(String locator) {
        this.locator = locator;
    }

    public String getPlanningGroup() {
        return planningGroup;
    }

    public void setPlanningGroup(String planningGroup) {
        this.planningGroup = planningGroup;
    }

    public String getTransactedBy() {
        return transactedBy;
    }

    public void setTransactedBy(String transactedBy) {
        this.transactedBy = transactedBy;
    }

    public String getLlComponentBomConfigId() {
        return llComponentBomConfigId;
    }

    public void setLlComponentBomConfigId(String llComponentBomConfigId) {
        this.llComponentBomConfigId = llComponentBomConfigId;
    }

    public boolean isBypassTransactionStatusNotOut() {
        return bypassTransactionStatusNotOut;
    }

    public void setBypassTransactionStatusNotOut(boolean bypassTransactionStatusNotOut) {
        this.bypassTransactionStatusNotOut = bypassTransactionStatusNotOut;
    }

    public String getSerialNumberToTransact() {
        return serialNumberToTransact;
    }

    public void setSerialNumberToTransact(String serialNumberToTransact) {
        this.serialNumberToTransact = serialNumberToTransact;
    }

    public String getLotCodeToTransact() {
        return lotCodeToTransact;
    }

    public void setLotCodeToTransact(String lotCodeToTransact) {
        this.lotCodeToTransact = lotCodeToTransact;
    }

    public String getReasonCode() {
        return reasonCode;
    }

    public void setReasonCode(String reasonCode) {
        this.reasonCode = reasonCode;
    }

    public boolean isBypassOverConsumptionValidation() {
        return bypassOverConsumptionValidation;
    }

    public void setBypassOverConsumptionValidation(boolean bypassOverConsumptionValidation) {
        this.bypassOverConsumptionValidation = bypassOverConsumptionValidation;
    }
}
