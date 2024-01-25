// LINT_TAG 4C1455805BC383BE302B4E31D14FB8A669C4A8F0DB0E2F8B749A727FF418CC40
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class GWorkOrdersPickList  extends DomainBase {

     private long GWorkOrdersPickListPk;
     private String workOrder;
     private BigDecimal picklistSeqNo;
     private String businessUnit;
     private String RStatus;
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
     private String whoModified;
     @JsonSerialize(using= UTCDateSerializer.class)
     @JsonDeserialize(using= UTCDateDeserializer.class)
     private Date dateModified;
     private String heatCode;
     private String lowerWorkOrder;
     private String hostMrpType;
     private String hostOrganization;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date hostLastImportDate;
     private String llComponentBomConfigId;
     private String locatorId;
     private Long projectId;
     private Long taskId;
     private String planningGroup;
     private Long transactionId;

    public GWorkOrdersPickList() {
    }

	
    public GWorkOrdersPickList(long GWorkOrdersPickListPk, String workOrder, BigDecimal picklistSeqNo, String businessUnit, String RStatus, String component) {
        this.GWorkOrdersPickListPk = GWorkOrdersPickListPk;
        this.workOrder = workOrder;
        this.picklistSeqNo = picklistSeqNo;
        this.businessUnit = businessUnit;
        this.RStatus = RStatus;
        this.component = component;
    }
    public GWorkOrdersPickList(long GWorkOrdersPickListPk, String workOrder, BigDecimal picklistSeqNo, String businessUnit, String RStatus, String component,
                               String componentDesc, String componentRev, String warehouse, String operation, String floorStockCode, String stockLocation, BigDecimal qtyRequired,
                               BigDecimal qtyIssued, String batchLotCode, String dateCode, String receiverNumber, String serialNumber, String whoModified, Date dateModified,
                               String heatCode, String lowerWorkOrder, String hostMrpType, String hostOrganization, Date hostLastImportDate, String llComponentBomConfigId,
                               String locatorId, Long projectId, Long taskId, String planningGroup, Long transactionId) {
       this.GWorkOrdersPickListPk = GWorkOrdersPickListPk;
       this.workOrder = workOrder;
       this.picklistSeqNo = picklistSeqNo;
       this.businessUnit = businessUnit;
       this.RStatus = RStatus;
       this.component = component;
       this.componentDesc = componentDesc;
       this.componentRev = componentRev;
       this.warehouse = warehouse;
       this.operation = operation;
       this.floorStockCode = floorStockCode;
       this.stockLocation = stockLocation;
       this.qtyRequired = qtyRequired;
       this.qtyIssued = qtyIssued;
       this.batchLotCode = batchLotCode;
       this.dateCode = dateCode;
       this.receiverNumber = receiverNumber;
       this.serialNumber = serialNumber;
       this.whoModified = whoModified;
       this.dateModified = dateModified;
       this.heatCode = heatCode;
       this.lowerWorkOrder = lowerWorkOrder;
       this.hostMrpType = hostMrpType;
       this.hostOrganization = hostOrganization;
       this.hostLastImportDate = hostLastImportDate;
       this.llComponentBomConfigId = llComponentBomConfigId;
       this.locatorId = locatorId;
       this.projectId = projectId;
       this.taskId = taskId;
       this.planningGroup = planningGroup;
       this.transactionId = transactionId;
    }
   
    public long getGWorkOrdersPickListPk() {
        return this.GWorkOrdersPickListPk;
    }
    
    public void setGWorkOrdersPickListPk(long GWorkOrdersPickListPk) {
        this.GWorkOrdersPickListPk = GWorkOrdersPickListPk;
    }
    public String getWorkOrder() {
        return this.workOrder;
    }
    
    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }
    public BigDecimal getPicklistSeqNo() {
        return this.picklistSeqNo;
    }
    
    public void setPicklistSeqNo(BigDecimal picklistSeqNo) {
        this.picklistSeqNo = picklistSeqNo;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public String getRStatus() {
        return this.RStatus;
    }
    
    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    public String getComponent() {
        return this.component;
    }
    
    public void setComponent(String component) {
        this.component = component;
    }
    public String getComponentDesc() {
        return this.componentDesc;
    }
    
    public void setComponentDesc(String componentDesc) {
        this.componentDesc = componentDesc;
    }
    public String getComponentRev() {
        return this.componentRev;
    }
    
    public void setComponentRev(String componentRev) {
        this.componentRev = componentRev;
    }
    public String getWarehouse() {
        return this.warehouse;
    }
    
    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }
    public String getOperation() {
        return this.operation;
    }
    
    public void setOperation(String operation) {
        this.operation = operation;
    }
    public String getFloorStockCode() {
        return this.floorStockCode;
    }
    
    public void setFloorStockCode(String floorStockCode) {
        this.floorStockCode = floorStockCode;
    }
    public String getStockLocation() {
        return this.stockLocation;
    }
    
    public void setStockLocation(String stockLocation) {
        this.stockLocation = stockLocation;
    }
    public BigDecimal getQtyRequired() {
        return this.qtyRequired;
    }
    
    public void setQtyRequired(BigDecimal qtyRequired) {
        this.qtyRequired = qtyRequired;
    }
    public BigDecimal getQtyIssued() {
        return this.qtyIssued;
    }
    
    public void setQtyIssued(BigDecimal qtyIssued) {
        this.qtyIssued = qtyIssued;
    }
    public String getBatchLotCode() {
        return this.batchLotCode;
    }
    
    public void setBatchLotCode(String batchLotCode) {
        this.batchLotCode = batchLotCode;
    }
    public String getDateCode() {
        return this.dateCode;
    }
    
    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }
    public String getReceiverNumber() {
        return this.receiverNumber;
    }
    
    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }
    public String getSerialNumber() {
        return this.serialNumber;
    }
    
    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }
    public String getWhoModified() {
        return this.whoModified;
    }
    
    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
    public Date getDateModified() {
        return this.dateModified;
    }
    
    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
    public String getHeatCode() {
        return this.heatCode;
    }
    
    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }
    public String getLowerWorkOrder() {
        return this.lowerWorkOrder;
    }
    
    public void setLowerWorkOrder(String lowerWorkOrder) {
        this.lowerWorkOrder = lowerWorkOrder;
    }
    public String getHostMrpType() {
        return this.hostMrpType;
    }
    
    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }
    public String getHostOrganization() {
        return this.hostOrganization;
    }
    
    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }
    public Date getHostLastImportDate() {
        return this.hostLastImportDate;
    }
    
    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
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
    
}
