// LINT_TAG 29D31922A882542B17385FA7EDEA28E60418FDFFCC96C38E759836A58BF343C7

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_LOT_TRANSACTIONS")
public class GLotTransactions {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_LOT_TRANSACTIONS_PK")
    private long gLotTransactionsPk;
    @Column(name = "HOST_ORGANIZATION", length = 20)
    private String hostOrganization;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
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
    @Column(name = "LOCATOR_ID", length = 15)
    private String locatorId;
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
    @Column(name = "LOT_NUMBER", length = 80)
    private String lotNumber;

    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "EXPIRATION_DATE", length = 8)
    private Date expirationDate;
    @Column(name = "PLANNING_GROUP", length = 30)
    private String planningGroup;
    @Column(name = "TRANSACTION_QUANTITY")
    private BigDecimal transactionQuantity;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "HOST_LAST_IMPORT_DATE", length = 8)
    private Date hostLastImportDate;
    @Column(name = "HOST_MRP_TYPE", length = 24)
    private String hostMrpType;
    @Column(name = "INV_ABREV", length = 20)
    private String invAbbr;
    @Column(name = "RAW_INV", length = 20)
    private String rawInv;
    @Column(name = "SUB_INV", length = 20)
    private String subInv;
    @Column(name = "COM_STOCK_INV", length = 20)
    private String comStockInv;
    @Column(name = "COMMON_STOCK_FL", length = 1)
    private String commonStockFl;
    @Column(name = "MRP_OP", length = 1)
    private String mrpOp;

    public long getgLotTransactionsPk() {
        return gLotTransactionsPk;
    }

    public void setgLotTransactionsPk(long gLotTransactionsPk) {
        this.gLotTransactionsPk = gLotTransactionsPk;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getLocatorId() {
        return locatorId;
    }

    public void setLocatorId(String locatorId) {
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

    public String getLotNumber() {
        return lotNumber;
    }

    public void setLotNumber(String lotNumber) {
        this.lotNumber = lotNumber;
    }

    public Date getExpirationDate() {
        return expirationDate;
    }

    public void setExpirationDate(Date expirationDate) {
        this.expirationDate = expirationDate;
    }

    public String getPlanningGroup() {
        return planningGroup;
    }

    public void setPlanningGroup(String planningGroup) {
        this.planningGroup = planningGroup;
    }

    public BigDecimal getTransactionQuantity() {
        return transactionQuantity;
    }

    public void setTransactionQuantity(BigDecimal transactionQuantity) {
        this.transactionQuantity = transactionQuantity;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public String getInvAbbr() {
        return invAbbr;
    }

    public void setInvAbbr(String invAbbr) {
        this.invAbbr = invAbbr;
    }

    public String getRawInv() {
        return rawInv;
    }

    public void setRawInv(String rawInv) {
        this.rawInv = rawInv;
    }

    public String getSubInv() {
        return subInv;
    }

    public void setSubInv(String subInv) {
        this.subInv = subInv;
    }

    public String getComStockInv() {
        return comStockInv;
    }

    public void setComStockInv(String comStockInv) {
        this.comStockInv = comStockInv;
    }

    public String getCommonStockFl() {
        return commonStockFl;
    }

    public void setCommonStockFl(String commonStockFl) {
        this.commonStockFl = commonStockFl;
    }

    public String getMrpOp() {
        return mrpOp;
    }

    public void setMrpOp(String mrpOp) {
        this.mrpOp = mrpOp;
    }
}