// LINT_TAG C85B7B1C8EA253FFE8AAAA45F70C5A507A900D881BB3A54D89CAE3698247E1DC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class TcmInventoryMassUpdateRespObj {
    private String inventoryItemNumber;
    private String inventoryStatus;
    private Long commentMtsn;
    private Long attachmentGrp;
    private String revisedBy;
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    private Date dateRevised;
    private long revision;
    private long tcmInventoryPk;
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    private Date shelfLifeExpirationDate;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date shelfLifeWipExpirationDate;
    private Long remainingRoomMinutes;
    private Long requalificationPerformed;
    private String preReleaseNumber;
    private BigDecimal remainingContainerQty;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date storageLifeExpirationDate;
    private Long remainingHandlingLifeMinutes;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateOfInvManRecShi;
    private String shelfLifeCalcDateType;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date lifeLimitExpDate;
    private Long handlingLifeMinutes;
    private Long mechanicalLifeMinutes;
    private Long stagingLifeMinutes;
    private Long accumulatedTime;


    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getInventoryStatus() {
        return inventoryStatus;
    }

    public void setInventoryStatus(String inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
    }

    public Long getCommentMtsn() {
        return commentMtsn;
    }

    public void setCommentMtsn(Long commentMtsn) {
        this.commentMtsn = commentMtsn;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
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

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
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

    public Date getShelfLifeWipExpirationDate() {
        return shelfLifeWipExpirationDate;
    }

    public void setShelfLifeWipExpirationDate(Date shelfLifeWipExpirationDate) {
        this.shelfLifeWipExpirationDate = shelfLifeWipExpirationDate;
    }

    public Long getRemainingRoomMinutes() {
        return remainingRoomMinutes;
    }

    public void setRemainingRoomMinutes(Long remainingRoomMinutes) {
        this.remainingRoomMinutes = remainingRoomMinutes;
    }

    public Long getRequalificationPerformed() {
        return requalificationPerformed;
    }

    public void setRequalificationPerformed(Long requalificationPerformed) {
        this.requalificationPerformed = requalificationPerformed;
    }

    public String getPreReleaseNumber() {
        return preReleaseNumber;
    }

    public void setPreReleaseNumber(String preReleaseNumber) {
        this.preReleaseNumber = preReleaseNumber;
    }

    public BigDecimal getRemainingContainerQty() {
        return remainingContainerQty;
    }

    public void setRemainingContainerQty(BigDecimal remainingContainerQty) {
        this.remainingContainerQty = remainingContainerQty;
    }

    public Date getStorageLifeExpirationDate() {
        return storageLifeExpirationDate;
    }

    public void setStorageLifeExpirationDate(Date storageLifeExpirationDate) {
        this.storageLifeExpirationDate = storageLifeExpirationDate;
    }

    public Long getRemainingHandlingLifeMinutes() {
        return remainingHandlingLifeMinutes;
    }

    public void setRemainingHandlingLifeMinutes(Long remainingHandlingLifeMinutes) {
        this.remainingHandlingLifeMinutes = remainingHandlingLifeMinutes;
    }

    public Date getDateOfInvManRecShi() {
        return dateOfInvManRecShi;
    }

    public void setDateOfInvManRecShi(Date dateOfInvManRecShi) {
        this.dateOfInvManRecShi = dateOfInvManRecShi;
    }

    public String getShelfLifeCalcDateType() {
        return shelfLifeCalcDateType;
    }

    public void setShelfLifeCalcDateType(String shelfLifeCalcDateType) {
        this.shelfLifeCalcDateType = shelfLifeCalcDateType;
    }

    public Date getLifeLimitExpDate() {
        return lifeLimitExpDate;
    }

    public void setLifeLimitExpDate(Date lifeLimitExpDate) {
        this.lifeLimitExpDate = lifeLimitExpDate;
    }

    public Long getHandlingLifeMinutes() {
        return handlingLifeMinutes;
    }

    public void setHandlingLifeMinutes(Long handlingLifeMinutes) {
        this.handlingLifeMinutes = handlingLifeMinutes;
    }

    public Long getMechanicalLifeMinutes() {
        return mechanicalLifeMinutes;
    }

    public void setMechanicalLifeMinutes(Long mechanicalLifeMinutes) {
        this.mechanicalLifeMinutes = mechanicalLifeMinutes;
    }

    public Long getStagingLifeMinutes() {
        return stagingLifeMinutes;
    }

    public void setStagingLifeMinutes(Long stagingLifeMinutes) {
        this.stagingLifeMinutes = stagingLifeMinutes;
    }

    public Long getAccumulatedTime() {
        return accumulatedTime;
    }

    public void setAccumulatedTime(Long accumulatedTime) {
        this.accumulatedTime = accumulatedTime;
    }
}
