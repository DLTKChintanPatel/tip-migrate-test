// LINT_TAG 12E597BAD4CB8032108DA0B0449CE78B8D2C88C9BB3AE693B65F67BD4E355EC3

package com.tiptech.tipqadatamodel.domain;


import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_SN_TRANSACTIONS")
public class StgSnTransactions extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "STG_SN_TRANSACTIONS_ID")
    private long stgSnTransactionsId;
    @Column(name = "WAREHOUSE", length = 8)
    private String warehouse;
    @Column(name = "PART_NUMBER", nullable = false, length = 50)
    private String partNumber;
    @Column(name = "PART_DESC", length = 240)
    private String partDesc;
    @Column(name = "PART_DESC2", length = 240)
    private String partDesc2;
    @Column(name = "UNIT_OF_MEASURE", length = 3)
    private String unitOfMeasure;
    @Column(name = "PART_REVISION", length = 20)
    private String partRevision;
    @Column(name = "SUBINVENTORY", nullable = false, length = 20)
    private String subinventory;
    @Column(name = "LOCATOR_ID")
    private Long locatorId;
    @Column(name = "LOCATION_DESCRIPTION", length = 50)
    private String locationDescription;
    @Column(name = "ROW", length = 40)
    private String row;
    @Column(name = "RACK", length = 40)
    private String rack;
    @Column(name = "BIN", length = 40)
    private String bin;
    @Column(name = "PROJECT_ID")
    private Long projectId;
    @Column(name = "TASK_ID")
    private Long taskId;
    @Column(name = "DELIMITER", length = 1)
    private String delimiter;
    @Column(name = "LOCATOR", length = 204)
    private String locator;
    @Column(name = "SERIALNUM", nullable = false, length = 40)
    private String serialnum;
    @Column(name = "LOT_NUMBER", length = 80)
    private String lotNumber;
    @Column(name = "TRANSACTION_QUANTITY")
    private BigDecimal transactionQuantity;
    @Column(name = "PLANNING_GROUP", length = 30)
    private String planningGroup;

    public long getStgSnTransactionsId() {
        return stgSnTransactionsId;
    }

    public void setStgSnTransactionsId(long stgSnTransactionsId) {
        this.stgSnTransactionsId = stgSnTransactionsId;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getPartDesc2() {
        return partDesc2;
    }

    public void setPartDesc2(String partDesc2) {
        this.partDesc2 = partDesc2;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getSubinventory() {
        return subinventory;
    }

    public void setSubinventory(String subinventory) {
        this.subinventory = subinventory;
    }

    public Long getLocatorId() {
        return locatorId;
    }

    public void setLocatorId(Long locatorId) {
        this.locatorId = locatorId;
    }

    public String getLocationDescription() {
        return locationDescription;
    }

    public void setLocationDescription(String locationDescription) {
        this.locationDescription = locationDescription;
    }

    public String getRow() {
        return row;
    }

    public void setRow(String row) {
        this.row = row;
    }

    public String getRack() {
        return rack;
    }

    public void setRack(String rack) {
        this.rack = rack;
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

    public String getDelimiter() {
        return delimiter;
    }

    public void setDelimiter(String delimiter) {
        this.delimiter = delimiter;
    }

    public String getLocator() {
        return locator;
    }

    public void setLocator(String locator) {
        this.locator = locator;
    }

    public String getSerialnum() {
        return serialnum;
    }

    public void setSerialnum(String serialnum) {
        this.serialnum = serialnum;
    }

    public String getLotNumber() {
        return lotNumber;
    }

    public void setLotNumber(String lotNumber) {
        this.lotNumber = lotNumber;
    }

    public BigDecimal getTransactionQuantity() {
        return transactionQuantity;
    }

    public void setTransactionQuantity(BigDecimal transactionQuantity) {
        this.transactionQuantity = transactionQuantity;
    }

    public String getPlanningGroup() {
        return planningGroup;
    }

    public void setPlanningGroup(String planningGroup) {
        this.planningGroup = planningGroup;
    }

    @Override
    public String toString() {
        return "StgSnTransactions{" +
                "stgSnTransactionsId=" + stgSnTransactionsId +
                ", warehouse='" + warehouse + '\'' +
                ", partNumber='" + partNumber + '\'' +
                ", partDesc='" + partDesc + '\'' +
                ", partDesc2='" + partDesc2 + '\'' +
                ", unitOfMeasure='" + unitOfMeasure + '\'' +
                ", partRevision='" + partRevision + '\'' +
                ", subinventory='" + subinventory + '\'' +
                ", locatorId=" + locatorId +
                ", locationDescription='" + locationDescription + '\'' +
                ", row='" + row + '\'' +
                ", rack='" + rack + '\'' +
                ", bin='" + bin + '\'' +
                ", projectId=" + projectId +
                ", taskId=" + taskId +
                ", delimiter='" + delimiter + '\'' +
                ", locator='" + locator + '\'' +
                ", serialnum='" + serialnum + '\'' +
                ", lotNumber='" + lotNumber + '\'' +
                ", transactionQuantity=" + transactionQuantity +
                ", planningGroup='" + planningGroup + '\'' +
                '}';
    }
}