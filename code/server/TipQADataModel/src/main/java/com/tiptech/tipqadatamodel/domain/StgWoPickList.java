// LINT_TAG 10BFF23119DFA23ED19CEA1A391685DF392D4AFE9EBDB01B26B94E22B1C283F4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@AllArgsConstructor
@Entity
@Table(name = "STG_WO_PICK_LIST")
public class StgWoPickList extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "WO_PICK_LIST_ID")
    private long woPickListId;
    @Column(name = "WORK_ORDER", nullable = false, length = 50)
    private String workOrder;
    @Column(name = "PICKLIST_SEQ_NO", nullable = false)
    private long picklistSeqNo;
    @Column(name = "COMPONENT", nullable = false, length = 50)
    private String component;
    @Column(name = "COMPONENT_DESC", length = 75)
    private String componentDesc;
    @Column(name = "COMPONENT_REV", length = 10)
    private String componentRev;
    @Column(name = "WAREHOUSE", length = 8)
    private String warehouse;
    @Column(name = "OPERATION", length = 15)
    private String operation;
    @Column(name = "FLOOR_STOCK_CODE", length = 1)
    private String floorStockCode;
    @Column(name = "STOCK_LOCATION", length = 7)
    private String stockLocation;
    @Column(name = "QTY_REQUIRED")
    private BigDecimal qtyRequired;
    @Column(name = "QTY_ISSUED")
    private BigDecimal qtyIssued;
    @Column(name = "BATCH_LOT_CODE", length = 50)
    private String batchLotCode;
    @Column(name = "DATE_CODE", length = 20)
    private String dateCode;
    @Column(name = "RECEIVER_NUMBER", length = 50)
    private String receiverNumber;
    @Column(name = "SERIAL_NUMBER", length = 40)
    private String serialNumber;
    @Column(name = "HEAT_CODE", length = 20)
    private String heatCode;
    @Column(name = "LOWER_WORK_ORDER", length = 50)
    private String lowerWorkOrder;
    @Column(name = "LL_COMPONENT_BOM_CONFIG_ID", length = 20)
    private String llComponentBomConfigId;
    @Column(name = "LOCATOR_ID", length = 15)
    private String locatorId;
    @Column(name = "PROJECT_ID")
    private Long projectId;
    @Column(name = "TASK_ID")
    private Long taskId;
    @Column(name = "PLANNING_GROUP", length = 30)
    private String planningGroup;
    @Column(name = "TRANSACTION_ID")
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