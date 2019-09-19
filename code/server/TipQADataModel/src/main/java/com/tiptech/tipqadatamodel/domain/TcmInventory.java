// LINT_TAG F9436D47A52483B27150C808216D55BD87BF3CEC553FE15ACBA9ECF652396B7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;

/**
 *
 * @author rafiul
 */
public class TcmInventory extends DomainBase {

    private String inventoryItemNumber;
    private String lotCode;
    private String container;
    private String inventoryStatus;
    private String toolNum;
    private String poNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfInventory;
    private String receivedBy;
    private String receiverNumber;
    private long requalificationPerformed;
    private String inspectedBy;
    private long commentMtsn;
    private Long attachmentGrp;
    private long revision;
    private String revisedBy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateRevised;
    private String receiverDisposition;
    private String certificateNumber;
    private String preReleaseNumber;
    @JsonProperty("rStatus")
    private String rStatus;
    private String businessUnit;
    private long tcmInventoryPk;    
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shelfLifeExpirationDate;
    private long poLine;
    private long poReleaseNum;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateReceiverCompleted;
    private Long remainingRoomMinutes;
    private Long transactionSn;
    private String workOrder;
    private String containerOpened;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateContainerOpened;    
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shelfLifeWipExpirationDate;
    private String partNumber;
    private String partBuyer;
    private String partPlanner;
    private Long roomLifeMinutes;
    private Long requalificationLimit;
    private String mslLevel;
    private String msdsNumber;
    private Long shelfLifeDaysWip;
    private Long shelfLifeWarningDays;
    private Long roomLifeWarningMinutes;
    private Long coolerLifeMinutes;
    private Long coolerLifeWarningMinutes;
    private String contract;
    private String project;
    private String priorityRating;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date manufactureDate;
    private String supplier;
    
//    non db fields
    private String partDesc;
    private String supplierName;
    
    public TcmInventory() {
    }

    public TcmInventory(String inventoryItemNumber, String lotCode, String container,String inventoryStatus, String toolNum, String poNumber, Date dateOfInventory, String receivedBy, String receiverNumber, long requalificationPerformed, String inspectedBy, long commentMtsn, long revision, String revisedBy, Date dateRevised, String receiverDisposition, String certificateNumber, String preReleaseNumber, String rStatus, String businessUnit, long tcmInventoryPk, Date shelfLifeExpirationDate, long poLine, long poReleaseNum, Date dateReceiverCompleted, Long remainingRoomMinutes) {
        this.inventoryItemNumber = inventoryItemNumber;
        this.lotCode = lotCode;
        this.container = container;
        this.inventoryStatus = inventoryStatus;
        this.toolNum = toolNum;
        this.poNumber = poNumber;
        this.dateOfInventory = dateOfInventory;
        this.receivedBy = receivedBy;
        this.requalificationPerformed = requalificationPerformed;
        this.commentMtsn = commentMtsn;
        this.revision = revision;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.receiverDisposition = receiverDisposition;
        this.certificateNumber = certificateNumber;
        this.preReleaseNumber = preReleaseNumber;
        this.rStatus = rStatus;
        this.businessUnit = businessUnit;
        this.tcmInventoryPk = tcmInventoryPk;
        this.receiverNumber = receiverNumber;
        this.inspectedBy = inspectedBy;
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
        this.poLine = poLine;
        this.poReleaseNum = poReleaseNum;
        this.dateReceiverCompleted = dateReceiverCompleted;
        this.remainingRoomMinutes = remainingRoomMinutes;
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

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }

    public String getContainer() {
        return container;
    }

    public void setContainer(String container) {
        this.container = container;
    }

    public String getInventoryStatus() {
        return inventoryStatus;
    }

    public void setInventoryStatus(String inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
    }
    
    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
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

    public String getReceivedBy() {
        return receivedBy;
    }

    public void setReceivedBy(String receivedBy) {
        this.receivedBy = receivedBy;
    }

    public long getRequalificationPerformed() {
        return requalificationPerformed;
    }

    public void setRequalificationPerformed(long requalificationPerformed) {
        this.requalificationPerformed = requalificationPerformed;
    }

    public long getCommentMtsn() {
        return commentMtsn;
    }

    public void setCommentMtsn(long commentMtsn) {
        this.commentMtsn = commentMtsn;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getReceiverDisposition() {
        return receiverDisposition;
    }

    public void setReceiverDisposition(String receiverDisposition) {
        this.receiverDisposition = receiverDisposition;
    }

    public String getCertificateNumber() {
        return certificateNumber;
    }

    public void setCertificateNumber(String certificateNumber) {
        this.certificateNumber = certificateNumber;
    }

    public String getPreReleaseNumber() {
        return preReleaseNumber;
    }

    public void setPreReleaseNumber(String preReleaseNumber) {
        this.preReleaseNumber = preReleaseNumber;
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
    
    public long getTcmInventoryPk() {
        return tcmInventoryPk;
    }

    public void setTcmInventoryPk(long tcmInventoryPk) {
        this.tcmInventoryPk = tcmInventoryPk;
    }

    public Date getShelfLifeExpirationDate() {
        return shelfLifeExpirationDate;
    }

    public void setShelfLifeExpirationDate(Date shelfLifeExpirationDate) {
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }

    public long getPoReleaseNum() {
        return poReleaseNum;
    }

    public void setPoReleaseNum(long poReleaseNum) {
        this.poReleaseNum = poReleaseNum;
    }

    public Date getDateReceiverCompleted() {
        return dateReceiverCompleted;
    }

    public void setDateReceiverCompleted(Date dateReceiverCompleted) {
        this.dateReceiverCompleted = dateReceiverCompleted;
    }

    public Long getRemainingRoomMinutes() {
        return remainingRoomMinutes;
    }

    public void setRemainingRoomMinutes(Long remainingRoomMinutes) {
        this.remainingRoomMinutes = remainingRoomMinutes;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public Long getTransactionSn() {
        return transactionSn;
    }

    public void setTransactionSn(Long transactionSn) {
        this.transactionSn = transactionSn;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getContainerOpened() {
        return containerOpened;
    }

    public void setContainerOpened(String containerOpened) {
        this.containerOpened = containerOpened;
    }

    public Date getDateContainerOpened() {
        return dateContainerOpened;
    }

    public void setDateContainerOpened(Date dateContainerOpened) {
        this.dateContainerOpened = dateContainerOpened;
    }

    public Date getShelfLifeWipExpirationDate() {
        return shelfLifeWipExpirationDate;
    }

    public void setShelfLifeWipExpirationDate(Date shelfLifeWipExpirationDate) {
        this.shelfLifeWipExpirationDate = shelfLifeWipExpirationDate;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public Long getRoomLifeMinutes() {
        return roomLifeMinutes;
    }

    public void setRoomLifeMinutes(Long roomLifeMinutes) {
        this.roomLifeMinutes = roomLifeMinutes;
    }

    public Long getRequalificationLimit() {
        return requalificationLimit;
    }

    public void setRequalificationLimit(Long requalificationLimit) {
        this.requalificationLimit = requalificationLimit;
    }

    public String getMslLevel() {
        return mslLevel;
    }

    public void setMslLevel(String mslLevel) {
        this.mslLevel = mslLevel;
    }

    public String getMsdsNumber() {
        return msdsNumber;
    }

    public void setMsdsNumber(String msdsNumber) {
        this.msdsNumber = msdsNumber;
    }

    public Long getShelfLifeDaysWip() {
        return shelfLifeDaysWip;
    }

    public void setShelfLifeDaysWip(Long shelfLifeDaysWip) {
        this.shelfLifeDaysWip = shelfLifeDaysWip;
    }

    public Long getShelfLifeWarningDays() {
        return shelfLifeWarningDays;
    }

    public void setShelfLifeWarningDays(Long shelfLifeWarningDays) {
        this.shelfLifeWarningDays = shelfLifeWarningDays;
    }

    public Long getRoomLifeWarningMinutes() {
        return roomLifeWarningMinutes;
    }

    public void setRoomLifeWarningMinutes(Long roomLifeWarningMinutes) {
        this.roomLifeWarningMinutes = roomLifeWarningMinutes;
    }

    public Long getCoolerLifeMinutes() {
        return coolerLifeMinutes;
    }

    public void setCoolerLifeMinutes(Long coolerLifeMinutes) {
        this.coolerLifeMinutes = coolerLifeMinutes;
    }

    public Long getCoolerLifeWarningMinutes() {
        return coolerLifeWarningMinutes;
    }

    public void setCoolerLifeWarningMinutes(Long coolerLifeWarningMinutes) {
        this.coolerLifeWarningMinutes = coolerLifeWarningMinutes;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }
    
    public Date getManufactureDate() {
        return manufactureDate;
    }

    public void setManufactureDate(Date manufactureDate) {
        this.manufactureDate = manufactureDate;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }
    
    
}
