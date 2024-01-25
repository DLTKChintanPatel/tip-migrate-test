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
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author avmin
 */
public class ReceivingInspectionDTO extends BaseDTO implements Serializable {

    private long riRecordPk;
    private String inspOrigin;
    private String siteCode;
    private String inspStatus;
    private long risn;
    private String receiverNum;
    private String inspPriority;
    private String partNumber;
    private String supplier;
    private String partCriticalityCode;
    private String manufacturer;
    private String poNumber;
    private Long lineNumber;
    private String whoResp;
    private String inspBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date srcDateInserted;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dueDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateInsp;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompleted;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRec;
    private BigDecimal lotQty;
    private BigDecimal qtyOpen;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyRejected;
    private BigDecimal qtyMrb;
    private BigDecimal qtyScrap;
    private BigDecimal qtyDestroyed;
    private String factoryCode;
    private String country;
    private String workOrder;
    private String location;
    private String warehouse;
    private String wdsProject;
    private String partRevision;
    private String inspRequired;
    private BigDecimal purchPrice;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shelfLifeExpire;
    private Long timeSpent;
    private String commRefNum;
    private String partGroup;
    private String currentOperation;
    private String isSerialized;
    private String iitype;
    private String startedBy;
    private String whoModified;
    private String autoReceiver;
    private String programCode;
    private String reinspect;
    private String ardNumber;
    private String businessUnit;

    public long getRiRecordPk() {
        return riRecordPk;
    }

    public void setRiRecordPk(long riRecordPk) {
        this.riRecordPk = riRecordPk;
    }

    public String getInspOrigin() {
        return inspOrigin;
    }

    public void setInspOrigin(String inspOrigin) {
        this.inspOrigin = inspOrigin;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
    }

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getInspPriority() {
        return inspPriority;
    }

    public void setInspPriority(String inspPriority) {
        this.inspPriority = inspPriority;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getWhoResp() {
        return whoResp;
    }

    public void setWhoResp(String whoResp) {
        this.whoResp = whoResp;
    }

    public String getInspBy() {
        return inspBy;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }

    public Date getSrcDateInserted() {
        return srcDateInserted;
    }

    public void setSrcDateInserted(Date srcDateInserted) {
        this.srcDateInserted = srcDateInserted;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public Date getDateInsp() {
        return dateInsp;
    }

    public void setDateInsp(Date dateInsp) {
        this.dateInsp = dateInsp;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public Date getDateRec() {
        return dateRec;
    }

    public void setDateRec(Date dateRec) {
        this.dateRec = dateRec;
    }

    public BigDecimal getLotQty() {
        return lotQty;
    }

    public void setLotQty(BigDecimal lotQty) {
        this.lotQty = lotQty;
    }

    public BigDecimal getQtyOpen() {
        return qtyOpen;
    }

    public void setQtyOpen(BigDecimal qtyOpen) {
        this.qtyOpen = qtyOpen;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public BigDecimal getQtyRejected() {
        return qtyRejected;
    }

    public void setQtyRejected(BigDecimal qtyRejected) {
        this.qtyRejected = qtyRejected;
    }

    public BigDecimal getQtyMrb() {
        return qtyMrb;
    }

    public void setQtyMrb(BigDecimal qtyMrb) {
        this.qtyMrb = qtyMrb;
    }

    public BigDecimal getQtyScrap() {
        return qtyScrap;
    }

    public void setQtyScrap(BigDecimal qtyScrap) {
        this.qtyScrap = qtyScrap;
    }

    public BigDecimal getQtyDestroyed() {
        return qtyDestroyed;
    }

    public void setQtyDestroyed(BigDecimal qtyDestroyed) {
        this.qtyDestroyed = qtyDestroyed;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getWdsProject() {
        return wdsProject;
    }

    public void setWdsProject(String wdsProject) {
        this.wdsProject = wdsProject;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getInspRequired() {
        return inspRequired;
    }

    public void setInspRequired(String inspRequired) {
        this.inspRequired = inspRequired;
    }

    public BigDecimal getPurchPrice() {
        return purchPrice;
    }

    public void setPurchPrice(BigDecimal purchPrice) {
        this.purchPrice = purchPrice;
    }

    public Date getShelfLifeExpire() {
        return shelfLifeExpire;
    }

    public void setShelfLifeExpire(Date shelfLifeExpire) {
        this.shelfLifeExpire = shelfLifeExpire;
    }

    public Long getTimeSpent() {
        return timeSpent;
    }

    public void setTimeSpent(Long timeSpent) {
        this.timeSpent = timeSpent;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getCurrentOperation() {
        return currentOperation;
    }

    public void setCurrentOperation(String currentOperation) {
        this.currentOperation = currentOperation;
    }

    public String getIsSerialized() {
        return isSerialized;
    }

    public void setIsSerialized(String isSerialized) {
        this.isSerialized = isSerialized;
    }

    public String getIitype() {
        return iitype;
    }

    public void setIitype(String iitype) {
        this.iitype = iitype;
    }

    public String getStartedBy() {
        return startedBy;
    }

    public void setStartedBy(String startedBy) {
        this.startedBy = startedBy;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getAutoReceiver() {
        return autoReceiver;
    }

    public void setAutoReceiver(String autoReceiver) {
        this.autoReceiver = autoReceiver;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getReinspect() {
        return reinspect;
    }

    public void setReinspect(String reinspect) {
        this.reinspect = reinspect;
    }

    public String getArdNumber() {
        return ardNumber;
    }

    public void setArdNumber(String ardNumber) {
        this.ardNumber = ardNumber;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}
