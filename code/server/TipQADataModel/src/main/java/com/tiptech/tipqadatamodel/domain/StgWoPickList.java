// LINT_TAG 10BFF23119DFA23ED19CEA1A391685DF392D4AFE9EBDB01B26B94E22B1C283F4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;

import java.math.BigDecimal;

@AllArgsConstructor
public class StgWoPickList extends StgMasterBase {
    private long woPickListId;
    private String workOrder;
    private long picklistSeqNo;
    private String component;
    private String componentDesc;
    private String componentRev;
    private String warehouse;
    private String operation;
    private String floorStockCode;
    private String stockLocation;
    private BigDecimal qtyRequired;
    private BigDecimal qtyIssued;
    private String batchLotCode;
    private String dateCode;
    private String receiverNumber;
    private String serialNumber;
    private String heatCode;
    private String lowerWorkOrder;
    private String llComponentBomConfigId;
    private String locatorId;
    private Long projectId;
    private Long taskId;
    private String planningGroup;
    private Long transactionId;

    public StgWoPickList() {
    }

    public long getWoPickListId() {
        return woPickListId;
    }

    public void setWoPickListId(long woPickListId) {
        this.woPickListId = woPickListId;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public long getPicklistSeqNo() {
        return picklistSeqNo;
    }

    public void setPicklistSeqNo(long picklistSeqNo) {
        this.picklistSeqNo = picklistSeqNo;
    }

    public String getComponent() {
        return component;
    }

    public void setComponent(String component) {
        this.component = component;
    }

    public String getComponentDesc() {
        return componentDesc;
    }

    public void setComponentDesc(String componentDesc) {
        this.componentDesc = componentDesc;
    }

    public String getComponentRev() {
        return componentRev;
    }

    public void setComponentRev(String componentRev) {
        this.componentRev = componentRev;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public String getFloorStockCode() {
        return floorStockCode;
    }

    public void setFloorStockCode(String floorStockCode) {
        this.floorStockCode = floorStockCode;
    }

    public String getStockLocation() {
        return stockLocation;
    }

    public void setStockLocation(String stockLocation) {
        this.stockLocation = stockLocation;
    }

    public BigDecimal getQtyRequired() {
        return qtyRequired;
    }

    public void setQtyRequired(BigDecimal qtyRequired) {
        this.qtyRequired = qtyRequired;
    }

    public BigDecimal getQtyIssued() {
        return qtyIssued;
    }

    public void setQtyIssued(BigDecimal qtyIssued) {
        this.qtyIssued = qtyIssued;
    }

    public String getBatchLotCode() {
        return batchLotCode;
    }

    public void setBatchLotCode(String batchLotCode) {
        this.batchLotCode = batchLotCode;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getLowerWorkOrder() {
        return lowerWorkOrder;
    }

    public void setLowerWorkOrder(String lowerWorkOrder) {
        this.lowerWorkOrder = lowerWorkOrder;
    }

    public String getLlComponentBomConfigId() {
        return llComponentBomConfigId;
    }

    public void setLlComponentBomConfigId(String llComponentBomConfigId) {
        this.llComponentBomConfigId = llComponentBomConfigId;
    }

    public String getLocatorId() {
        return locatorId;
    }

    public void setLocatorId(String locatorId) {
        this.locatorId = locatorId;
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

    public String getPlanningGroup() {
        return planningGroup;
    }

    public void setPlanningGroup(String planningGroup) {
        this.planningGroup = planningGroup;
    }

    public Long getTransactionId() {
        return transactionId;
    }

    public void setTransactionId(Long transactionId) {
        this.transactionId = transactionId;
    }

    @Override
    public String toString() {
        return "StgWoPickList{" +
                "woPickListId=" + woPickListId +
                ", workOrder='" + workOrder + '\'' +
                ", picklistSeqNo=" + picklistSeqNo +
                ", component='" + component + '\'' +
                ", componentDesc='" + componentDesc + '\'' +
                ", componentRev='" + componentRev + '\'' +
                ", warehouse='" + warehouse + '\'' +
                ", operation='" + operation + '\'' +
                ", floorStockCode='" + floorStockCode + '\'' +
                ", stockLocation='" + stockLocation + '\'' +
                ", qtyRequired=" + qtyRequired +
                ", qtyIssued=" + qtyIssued +
                ", batchLotCode='" + batchLotCode + '\'' +
                ", dateCode='" + dateCode + '\'' +
                ", receiverNumber='" + receiverNumber + '\'' +
                ", serialNumber='" + serialNumber + '\'' +
                ", heatCode='" + heatCode + '\'' +
                ", lowerWorkOrder='" + lowerWorkOrder + '\'' +
                ", llComponentBomConfigId='" + llComponentBomConfigId + '\'' +
                ", locatorId='" + locatorId + '\'' +
                ", projectId=" + projectId +
                ", taskId=" + taskId +
                ", planningGroup='" + planningGroup + '\'' +
                ", transactionId=" + transactionId +
                '}';
    }
}
