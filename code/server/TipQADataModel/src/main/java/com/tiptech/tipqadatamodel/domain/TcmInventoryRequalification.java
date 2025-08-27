// LINT_TAG BF3410EA21C7E87B4B889260BBB380B3ECA815F96EA088CDDE72402149C8164A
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

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rafiul
 */
public class TcmInventoryRequalification extends DomainBase {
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
    private long tcmInventoryPk;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date newLifeLimitExpDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date currentLifeLimitExpDate;

    private String preReleaseNumber;

    // Enhanced Requalification Modal Fields (Bug TFS-2331817)
    private Long newMechanicalLifeMinutes;
    private Long newHandlingLifeMinutes;
    private Long newAccumulatedTime;
    private Long newStagingLifeMinutes;
    private String requalificationMode;
    private Long newRemainingMechanicalLifeMinutes;
    private Long newRemainingHandlingLifeMinutes;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date newShelfLifeWipExpirationDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date newStorageLifeExpirationDate;
    private String inventoryStatusUpdate;
    private String preReleaseNumberUpdate;
    private String clearPreReleaseNumber;
    private BigDecimal newRemainingContainerQty;
    private String containerQtyUpdateType;
    private BigDecimal containerQtyUpdateValue;
    private String mechanicalLifeUpdateType;
    private Long mechanicalLifeUpdateValue;
    private String handlingLifeUpdateType;
    private Long handlingLifeUpdateValue;
    private String reasonForAdjustment;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfInvManRecShi;
    private String shelfLifeCalcDateType;
    private String launchedFromHeader;

    public TcmInventoryRequalification() {
    }

    public TcmInventoryRequalification(String requalifiedBy, Date dateOfRequalification, String authorizingDocument, Date currentShelfLifeExpirationDate, Long currentRemainingRoomMinutes, Date newShelfLifeExpirationDate, Long newRemainingRoomMinutes, long commentMtsn, String rStatus, String businessUnit, long tcmInventoryRequalificationPk) {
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

    public long getTcmInventoryPk() {
        return tcmInventoryPk;
    }

    public void setTcmInventoryPk(long tcmInventoryPk) {
        this.tcmInventoryPk = tcmInventoryPk;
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

    public Date getNewLifeLimitExpDate() {
        return newLifeLimitExpDate;
    }

    public void setNewLifeLimitExpDate(Date newLifeLimitExpDate) {
        this.newLifeLimitExpDate = newLifeLimitExpDate;
    }

    public Date getCurrentLifeLimitExpDate() {
        return currentLifeLimitExpDate;
    }

    public void setCurrentLifeLimitExpDate(Date currentLifeLimitExpDate) {
        this.currentLifeLimitExpDate = currentLifeLimitExpDate;
    }

    public String getPreReleaseNumber() {
        return preReleaseNumber;
    }

    public void setPreReleaseNumber(String preReleaseNumber) {
        this.preReleaseNumber = preReleaseNumber;
    }

    // Enhanced Requalification Modal Getters and Setters (Bug TFS-2331817)
    public Long getNewMechanicalLifeMinutes() {
        return newMechanicalLifeMinutes;
    }

    public void setNewMechanicalLifeMinutes(Long newMechanicalLifeMinutes) {
        this.newMechanicalLifeMinutes = newMechanicalLifeMinutes;
    }

    public Long getNewHandlingLifeMinutes() {
        return newHandlingLifeMinutes;
    }

    public void setNewHandlingLifeMinutes(Long newHandlingLifeMinutes) {
        this.newHandlingLifeMinutes = newHandlingLifeMinutes;
    }

    public Long getNewAccumulatedTime() {
        return newAccumulatedTime;
    }

    public void setNewAccumulatedTime(Long newAccumulatedTime) {
        this.newAccumulatedTime = newAccumulatedTime;
    }

    public Long getNewStagingLifeMinutes() {
        return newStagingLifeMinutes;
    }

    public void setNewStagingLifeMinutes(Long newStagingLifeMinutes) {
        this.newStagingLifeMinutes = newStagingLifeMinutes;
    }

    public String getRequalificationMode() {
        return requalificationMode;
    }

    public void setRequalificationMode(String requalificationMode) {
        this.requalificationMode = requalificationMode;
    }

    public Long getNewRemainingMechanicalLifeMinutes() {
        return newRemainingMechanicalLifeMinutes;
    }

    public void setNewRemainingMechanicalLifeMinutes(Long newRemainingMechanicalLifeMinutes) {
        this.newRemainingMechanicalLifeMinutes = newRemainingMechanicalLifeMinutes;
    }

    public Long getNewRemainingHandlingLifeMinutes() {
        return newRemainingHandlingLifeMinutes;
    }

    public void setNewRemainingHandlingLifeMinutes(Long newRemainingHandlingLifeMinutes) {
        this.newRemainingHandlingLifeMinutes = newRemainingHandlingLifeMinutes;
    }

    public Date getNewShelfLifeWipExpirationDate() {
        return newShelfLifeWipExpirationDate;
    }

    public void setNewShelfLifeWipExpirationDate(Date newShelfLifeWipExpirationDate) {
        this.newShelfLifeWipExpirationDate = newShelfLifeWipExpirationDate;
    }

    public Date getNewStorageLifeExpirationDate() {
        return newStorageLifeExpirationDate;
    }

    public void setNewStorageLifeExpirationDate(Date newStorageLifeExpirationDate) {
        this.newStorageLifeExpirationDate = newStorageLifeExpirationDate;
    }

    public String getInventoryStatusUpdate() {
        return inventoryStatusUpdate;
    }

    public void setInventoryStatusUpdate(String inventoryStatusUpdate) {
        this.inventoryStatusUpdate = inventoryStatusUpdate;
    }

    public String getPreReleaseNumberUpdate() {
        return preReleaseNumberUpdate;
    }

    public void setPreReleaseNumberUpdate(String preReleaseNumberUpdate) {
        this.preReleaseNumberUpdate = preReleaseNumberUpdate;
    }

    public String getClearPreReleaseNumber() {
        return clearPreReleaseNumber;
    }

    public void setClearPreReleaseNumber(String clearPreReleaseNumber) {
        this.clearPreReleaseNumber = clearPreReleaseNumber;
    }

    public BigDecimal getNewRemainingContainerQty() {
        return newRemainingContainerQty;
    }

    public void setNewRemainingContainerQty(BigDecimal newRemainingContainerQty) {
        this.newRemainingContainerQty = newRemainingContainerQty;
    }

    public String getContainerQtyUpdateType() {
        return containerQtyUpdateType;
    }

    public void setContainerQtyUpdateType(String containerQtyUpdateType) {
        this.containerQtyUpdateType = containerQtyUpdateType;
    }

    public BigDecimal getContainerQtyUpdateValue() {
        return containerQtyUpdateValue;
    }

    public void setContainerQtyUpdateValue(BigDecimal containerQtyUpdateValue) {
        this.containerQtyUpdateValue = containerQtyUpdateValue;
    }

    public String getMechanicalLifeUpdateType() {
        return mechanicalLifeUpdateType;
    }

    public void setMechanicalLifeUpdateType(String mechanicalLifeUpdateType) {
        this.mechanicalLifeUpdateType = mechanicalLifeUpdateType;
    }

    public Long getMechanicalLifeUpdateValue() {
        return mechanicalLifeUpdateValue;
    }

    public void setMechanicalLifeUpdateValue(Long mechanicalLifeUpdateValue) {
        this.mechanicalLifeUpdateValue = mechanicalLifeUpdateValue;
    }

    public String getHandlingLifeUpdateType() {
        return handlingLifeUpdateType;
    }

    public void setHandlingLifeUpdateType(String handlingLifeUpdateType) {
        this.handlingLifeUpdateType = handlingLifeUpdateType;
    }

    public Long getHandlingLifeUpdateValue() {
        return handlingLifeUpdateValue;
    }

    public void setHandlingLifeUpdateValue(Long handlingLifeUpdateValue) {
        this.handlingLifeUpdateValue = handlingLifeUpdateValue;
    }

    public String getReasonForAdjustment() {
        return reasonForAdjustment;
    }

    public void setReasonForAdjustment(String reasonForAdjustment) {
        this.reasonForAdjustment = reasonForAdjustment;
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

    public String getLaunchedFromHeader() {
        return launchedFromHeader;
    }

    public void setLaunchedFromHeader(String launchedFromHeader) {
        this.launchedFromHeader = launchedFromHeader;
    }
}
