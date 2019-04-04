// LINT_TAG 90791D736E0A62C8E92B5BEA1BB488CC63BEE8646525FB84228F1C3D6A80B1F3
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
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author rafiul
 */
public class TcmInventory extends DomainBase {
    private String inventoryItemNumber;
    private String lotCode;
    private long container;
    private String inventoryStatus;
    private String assetNumber;
    private String poNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfInventory;
    private String receivedBy;
    private String receiverNumber;
    private long requalificationLimit;
    private long requalificationPerformed;
    private String inspectedBy;
    private long commentMtsn;
    private long revision;
    private String revisedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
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
    private Long remainingRoomMinutes;
    
    public TcmInventory() {
    }

    public TcmInventory(String inventoryItemNumber, String lotCode, long container,String inventoryStatus, String assetNumber, String poNumber, Date dateOfInventory, String receivedBy, String receiverNumber, long requalificationLimit, long requalificationPerformed, String inspectedBy, long commentMtsn, long revision, String revisedBy, Date dateRevised, String receiverDisposition, String certificateNumber, String preReleaseNumber, String rStatus, String businessUnit, long tcmInventoryPk, Date shelfLifeExpirationDate) {
        this.inventoryItemNumber = inventoryItemNumber;
        this.lotCode = lotCode;
        this.container = container;
        this.inventoryStatus = inventoryStatus;
        this.assetNumber = assetNumber;
        this.poNumber = poNumber;
        this.dateOfInventory = dateOfInventory;
        this.receivedBy = receivedBy;
        this.requalificationLimit = requalificationLimit;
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

    public long getContainer() {
        return container;
    }

    public void setContainer(long container) {
        this.container = container;
    }

    public String getInventoryStatus() {
        return inventoryStatus;
    }

    public void setInventoryStatus(String inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
    }
    
    public String getAssetNumber() {
        return assetNumber;
    }

    public void setAssetNumber(String assetNumber) {
        this.assetNumber = assetNumber;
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

    public long getRequalificationLimit() {
        return requalificationLimit;
    }

    public void setRequalificationLimit(long requalificationLimit) {
        this.requalificationLimit = requalificationLimit;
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

    public Long getRemainingRoomMinutes() {
        return remainingRoomMinutes;
    }

    public void setRemainingRoomMinutes(Long remainingRoomMinutes) {
        this.remainingRoomMinutes = remainingRoomMinutes;
    }
}
