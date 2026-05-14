// LINT_TAG 5E83FF2712AFCD7B1366C64F16324F10A90F54FB6C1B5378468497BD0039595

package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.util.StringHelper;

import java.math.BigDecimal;
import java.util.Date;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_INV_TRANSACTIONS")
public class STGInventoryTransaction extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "STG_INV_TRANSACTION_ID")
    private long stgInvTransactionId;
    //private Date lastUpdateDate;
    private String organizationId;  //Number
    private String warehouse;       //	VARCHAR2	(3)
    private String partNumber;      //	VARCHAR2	(40)
    private String unitOfMeasure;   //VARCHAR2	(3)
    private String inventoryItemId; //Number
    private String partDescription;     //VARCHAR2	(240)
    private String partRevision;        //VARCHAR2(3)
    private String subinventoryCode;    //	VARCHAR2	(10)
    private String locatorId;           //  VARCHAR2    (15)
    private String locationDescription;     //VARCHAR2	(50)
    private String rowOrShelf;            //	VARCHAR2	(40)
    private String rack;                    //	VARCHAR2	(40)
    private String bin;                     //	VARCHAR2	(40)
    private Long projectId;                 //	VARCHAR2	(40)
    private Long taskId;                    //	VARCHAR2	(40)
    private String serialNumber;            //VARCHAR2	(30)
    private String snProvidedLotNumber;     //VARCHAR2	(80)
    private String snCurrentStatusDescription; //30 characters
    private String lotNumber;                   //VARCHAR2	(80)
    private Date lotExpirationDate;             //Date
    private String planningGroup;               //VARCHAR2	(30)
    private BigDecimal transactionQuantity; //Number
    private Long createTransactionId;   //Number
    private Long lastUpdateTransactionId;   //Number
    private String invAbbr;                    //VARCHAR2	(20)
    private String rawInv;                     //VARCHAR2	(20)
    private String subInv;                     //VARCHAR2	(20)
    private String comStockInv;                //VARCHAR2	(20)
    private String commonStockFl;              //VARCHAR2	(20)
    private String mrpOp;                      //VARCHAR2	(20)

    public STGInventoryTransaction() {
        super();
    }

    public long getStgInvTransactionId() {
        return stgInvTransactionId;
    }

    public void setStgInvTransactionId(long stgInvTransactionsId) {
        this.stgInvTransactionId = stgInvTransactionsId;
    }

    public String getOrganizationId() {
        return organizationId;
    }

    public void setOrganizationId(String organizationId) {
        this.organizationId = organizationId;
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

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getInventoryItemId() {
        return inventoryItemId;
    }

    public void setInventoryItemId(String inventoryItemId) {
        this.inventoryItemId = inventoryItemId;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getSubinventoryCode() {
        return subinventoryCode;
    }

    public void setSubinventoryCode(String subinventoryCode) {
        this.subinventoryCode = subinventoryCode;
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

    public String getRowOrShelf() {
        return rowOrShelf;
    }

    public void setRowOrShelf(String rowOrShelf) {
        this.rowOrShelf = rowOrShelf;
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

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getSnProvidedLotNumber() {
        return snProvidedLotNumber;
    }

    public void setSnProvidedLotNumber(String snProvidedLotNumber) {
        this.snProvidedLotNumber = snProvidedLotNumber;
    }

    public String getLotNumber() {
        return lotNumber;
    }

    public void setLotNumber(String lotNumber) {
        this.lotNumber = lotNumber;
    }

    public Date getLotExpirationDate() {
        return lotExpirationDate;
    }

    public void setLotExpirationDate(Date lotExpirationDate) {
        this.lotExpirationDate = lotExpirationDate;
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

    public Long getCreateTransactionId() {
        return createTransactionId;
    }

    public void setCreateTransactionId(Long createTransactionId) {
        this.createTransactionId = createTransactionId;
    }

    public Long getLastUpdateTransactionId() {
        return lastUpdateTransactionId;
    }

    public void setLastUpdateTransactionId(Long updateTransactionId) {
        this.lastUpdateTransactionId = updateTransactionId;
    }

    public String getSnCurrentStatusDescription() {
        return snCurrentStatusDescription;
    }

    public void setSnCurrentStatusDescription(String snCurrentStatusDescription) {
        this.snCurrentStatusDescription = snCurrentStatusDescription;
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

    @Override
    public String toString() {
        return "Inventory Transaction Record {" +
                "warehouse='" + warehouse + '\'' +
                ", part number='" + partNumber + '\'' +
                ", inventory item ID='" + inventoryItemId + '\'' +
                ", part revision='" + partRevision + '\'' +
                ", sub-inventory code='" + subinventoryCode + '\'' +
                ", locator ID=" + locatorId +
                ", serial number='" + serialNumber + '\'' +
                ", lot number='" + ((StringHelper.isNullorEmpty(serialNumber)) ? lotNumber : snProvidedLotNumber) + '\'' +
                ", planning group='" + planningGroup + '\'' +
                "} " ;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof STGInventoryTransaction)) {
            return false;
        }
        STGInventoryTransaction that = (STGInventoryTransaction) o;
        return (
                Objects.equals(getOrganizationId(), that.getOrganizationId()) &&
                        Objects.equals(getWarehouse(), that.getWarehouse()) &&
                        getPartNumber().equals(that.getPartNumber()) &&
                        Objects.equals(getPartRevision(), that.getPartRevision()) &&
                        getSubinventoryCode().equals(that.getSubinventoryCode()) &&
                        getLocatorId().equals(that.getLocatorId()) &&
                        Objects.equals(getRowOrShelf(), that.getRowOrShelf()) &&
                        Objects.equals(getRack(), that.getRack()) &&
                        Objects.equals(getBin(), that.getBin()) &&
                        Objects.equals(getProjectId(), that.getProjectId()) &&
                        Objects.equals(getTaskId(), that.getTaskId()) &&
                        Objects.equals(getSerialNumber(), that.getSerialNumber()) &&
                        Objects.equals(getSnProvidedLotNumber(), that.getSnProvidedLotNumber()) &&
                        Objects.equals(getLotNumber(), that.getLotNumber()) &&
                        Objects.equals(getPlanningGroup(), that.getPlanningGroup()) &&
                        getCreateTransactionId().equals(that.getCreateTransactionId()));
    }

    @Override
    public int hashCode() {
        return Objects.hash(getOrganizationId(), getWarehouse(), getPartNumber(), getPartRevision(), getSubinventoryCode(), getLocatorId(), getRowOrShelf(), getRack(), getBin(), getProjectId(), getTaskId(), getSerialNumber(), getLotNumber(), getPlanningGroup(), getCreateTransactionId());
    }
}