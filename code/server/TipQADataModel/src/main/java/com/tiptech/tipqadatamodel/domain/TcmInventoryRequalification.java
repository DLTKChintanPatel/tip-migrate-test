// LINT_TAG 1C5C462FE972286AF4E5B6CA7E6E5868CB092990490BB09E46E8F4D0BD36290D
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
public class TcmInventoryRequalification extends DomainBase {
    private String inventoryItemNumber;
    private String requalifiedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfRequalification;
    private String authorizingDocument;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date currentShelfLifeExpirationDate;
    private Long currentRemainingRoomMinutes;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date newShelfLifeExpirationDate;
    private Long newRemainingRoomMinutes;
    private long commentMtsn;
    private Long attachmentGrp;
    @JsonProperty("rStatus")
    private String rStatus;
    private String businessUnit;
    private long tcmInventoryRequalificationPk;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date currentShelfLifeWipExpirationDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date newShelfLifeWipExpirationDate;
    private String partNumber;

    public TcmInventoryRequalification() {
    }

    public TcmInventoryRequalification(String inventoryItemNumber, String requalifiedBy, Date dateOfRequalification, String authorizingDocument, Date currentShelfLifeExpirationDate, Long currentRemainingRoomMinutes, Date newShelfLifeExpirationDate, Long newRemainingRoomMinutes, long commentMtsn, String rStatus, String businessUnit, long tcmInventoryRequalificationPk) {
        this.inventoryItemNumber = inventoryItemNumber;
        this.requalifiedBy = requalifiedBy;
        this.dateOfRequalification = dateOfRequalification;
        this.authorizingDocument = authorizingDocument;
        this.currentShelfLifeExpirationDate = currentShelfLifeExpirationDate;
        this.currentRemainingRoomMinutes = currentRemainingRoomMinutes;
        this.newShelfLifeExpirationDate = newShelfLifeExpirationDate;
        this.newRemainingRoomMinutes = newRemainingRoomMinutes;
        this.commentMtsn = commentMtsn;
        this.rStatus = rStatus;
        this.businessUnit = businessUnit;
        this.tcmInventoryRequalificationPk = tcmInventoryRequalificationPk;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getRequalifiedBy() {
        return requalifiedBy;
    }

    public void setRequalifiedBy(String requalifiedBy) {
        this.requalifiedBy = requalifiedBy;
    }

    public Date getDateOfRequalification() {
        return dateOfRequalification;
    }

    public void setDateOfRequalification(Date dateOfRequalification) {
        this.dateOfRequalification = dateOfRequalification;
    }

    public String getAuthorizingDocument() {
        return authorizingDocument;
    }

    public void setAuthorizingDocument(String authorizingDocument) {
        this.authorizingDocument = authorizingDocument;
    }

    public Date getCurrentShelfLifeExpirationDate() {
        return currentShelfLifeExpirationDate;
    }

    public void setCurrentShelfLifeExpirationDate(Date currentShelfLifeExpirationDate) {
        this.currentShelfLifeExpirationDate = currentShelfLifeExpirationDate;
    }

    public Long getCurrentRemainingRoomMinutes() {
        return currentRemainingRoomMinutes;
    }

    public void setCurrentRemainingRoomMinutes(Long currentRemainingRoomMinutes) {
        this.currentRemainingRoomMinutes = currentRemainingRoomMinutes;
    }

    public Date getNewShelfLifeExpirationDate() {
        return newShelfLifeExpirationDate;
    }

    public void setNewShelfLifeExpirationDate(Date newShelfLifeExpirationDate) {
        this.newShelfLifeExpirationDate = newShelfLifeExpirationDate;
    }

    public Long getNewRemainingRoomMinutes() {
        return newRemainingRoomMinutes;
    }

    public void setNewRemainingRoomMinutes(Long newRemainingRoomMinutes) {
        this.newRemainingRoomMinutes = newRemainingRoomMinutes;
    }

    public long getCommentMtsn() {
        return commentMtsn;
    }

    public void setCommentMtsn(long commentMtsn) {
        this.commentMtsn = commentMtsn;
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

    public long getTcmInventoryRequalificationPk() {
        return tcmInventoryRequalificationPk;
    }

    public void setTcmInventoryRequalificationPk(long tcmInventoryRequalificationPk) {
        this.tcmInventoryRequalificationPk = tcmInventoryRequalificationPk;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public Date getCurrentShelfLifeWipExpirationDate() {
        return currentShelfLifeWipExpirationDate;
    }

    public void setCurrentShelfLifeWipExpirationDate(Date currentShelfLifeWipExpirationDate) {
        this.currentShelfLifeWipExpirationDate = currentShelfLifeWipExpirationDate;
    }

    public Date getNewShelfLifeWipExpirationDate() {
        return newShelfLifeWipExpirationDate;
    }

    public void setNewShelfLifeWipExpirationDate(Date newShelfLifeWipExpirationDate) {
        this.newShelfLifeWipExpirationDate = newShelfLifeWipExpirationDate;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }
}
