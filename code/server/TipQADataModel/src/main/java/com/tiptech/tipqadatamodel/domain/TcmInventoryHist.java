// LINT_TAG BC866FEE817373401E71EFBBEED4A4E2FDA3440208854682930C31EDDEA5B2ED
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

public class TcmInventoryHist extends DomainBase {

    private String inventoryItemNumber;
    private String lotCode;
    private String container;
    private String toolNum;
    private String inventoryStatus;
    private String poNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfInventory;
    private String receivedBy;
    private String receiverNumber;
    private Long requalificationPerformed;
    private String inspectedBy;
    private Long commentMtsn;
    private Long attachmentGrp;
    private Long revision;
    private String revisedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRevised;
    private String receiverDisposition;
    private String certificateNumber;
    private String preReleaseNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shelfLifeExpirationDate;
    private Long poLine;
    private Long poReleaseNum;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateReceiverCompleted;
    private Long remainingRoomMinutes;
    private String rStatus;
    private String businessUnit;
    private long tcmInventoryPk;
    private long tcmInventoryHistPk;
    private String workOrder;
    private String containerOpened;
    private Date dateContainerOpened;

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

    public String getReceivedBy() {
        return receivedBy;
    }

    public void setReceivedBy(String receivedBy) {
        this.receivedBy = receivedBy;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public Long getRequalificationPerformed() {
        return requalificationPerformed;
    }

    public void setRequalificationPerformed(Long requalificationPerformed) {
        this.requalificationPerformed = requalificationPerformed;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }

    public Long getCommentMtsn() {
        return commentMtsn;
    }

    public void setCommentMtsn(Long commentMtsn) {
        this.commentMtsn = commentMtsn;
    }

    public Long getRevision() {
        return revision;
    }

    public void setRevision(Long revision) {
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

    public Date getShelfLifeExpirationDate() {
        return shelfLifeExpirationDate;
    }

    public void setShelfLifeExpirationDate(Date shelfLifeExpirationDate) {
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
    }

    public Long getPoReleaseNum() {
        return poReleaseNum;
    }

    public void setPoReleaseNum(Long poReleaseNum) {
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

    public long getTcmInventoryHistPk() {
        return tcmInventoryHistPk;
    }

    public void setTcmInventoryHistPk(long tcmInventoryHistPk) {
        this.tcmInventoryHistPk = tcmInventoryHistPk;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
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
}
