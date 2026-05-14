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

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author rafiul
 */
@Entity
@Table(name = "TCM_INVENTORY_REQUALIFICATION")
public class TcmInventoryRequalification extends DomainBase {
    @Column(name = "REQUALIFIED_BY", nullable = false, length = 50)
    private String requalifiedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "DATE_OF_REQUALIFICATION", nullable = false, length = 8)
    private Date dateOfRequalification;
    @Column(name = "AUTHORIZING_DOCUMENT", length = 200)
    private String authorizingDocument;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "CURRENT_SHELF_LIFE_EXP_DATE", length = 8)
    private Date currentShelfLifeExpirationDate;
    @Column(name = "CURRENT_REMAINING_ROOM_MINUTES")
    private Long currentRemainingRoomMinutes;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "NEW_SHELF_LIFE_EXPIRATION_DATE", nullable = false, length = 8)
    private Date newShelfLifeExpirationDate;
    @Column(name = "NEW_REMAINING_ROOM_MINUTES", nullable = false)
    private Long newRemainingRoomMinutes;
    @Column(name = "COMMENT_MTSN")
    private long commentMtsn;
    @Column(name = "ATTACHMENT_GRP")
    private Long attachmentGrp;
    @JsonProperty("rStatus")
    @Column(name = "R_STATUS", nullable = false, length = 2)
    private String rStatus;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TCM_INV_REQUALIFICATION_PK")
    private long tcmInventoryRequalificationPk;
    @Column(name = "TCM_INVENTORY_PK", nullable = false)
    private long tcmInventoryPk;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "NEW_LIFE_LIMIT_EXP_DATE", length = 8)
    private Date newLifeLimitExpDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Transient
    private Date currentLifeLimitExpDate;

    @Transient
    private String preReleaseNumber;

    // Enhanced Requalification Modal Fields (Bug TFS-2331817)
    @Column(name = "NEW_MECHANICAL_LIFE_MINUTES")
    private Long newMechanicalLifeMinutes;
    @Column(name = "NEW_HANDLING_LIFE_MINUTES")
    private Long newHandlingLifeMinutes;
    @Column(name = "NEW_ACCUMULATED_TIME")
    private Long newAccumulatedTime;
    @Column(name = "NEW_STAGING_LIFE_MINUTES")
    private Long newStagingLifeMinutes;
    @Column(name = "REQUALIFICATION_MODE", length = 20)
    private String requalificationMode;
    @Column(name = "NEW_REMAINING_MECHANICAL_LIFE_MINUTES")
    private Long newRemainingMechanicalLifeMinutes;
    @Column(name = "NEW_REMAINING_HANDLING_LIFE_MINUTES")
    private Long newRemainingHandlingLifeMinutes;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "NEW_SHELF_LIFE_WIP_EXP_DATE", length = 8)
    private Date newShelfLifeWipExpirationDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "NEW_STORAGE_LIFE_EXP_DATE", length = 8)
    private Date newStorageLifeExpirationDate;
    @Column(name = "INVENTORY_STATUS_UPDATE", length = 50)
    private String inventoryStatusUpdate;
    @Column(name = "PRE_RELEASE_NUMBER_UPDATE", length = 50)
    private String preReleaseNumberUpdate;
    @Column(name = "CLEAR_PRE_RELEASE_NUMBER", length = 1)
    private String clearPreReleaseNumber;
    @Column(name = "NEW_REMAINING_CONTAINER_QTY")
    private BigDecimal newRemainingContainerQty;
    @Column(name = "CONTAINER_QTY_UPDATE_TYPE", length = 10)
    private String containerQtyUpdateType;
    @Column(name = "CONTAINER_QTY_UPDATE_VALUE")
    private BigDecimal containerQtyUpdateValue;
    @Column(name = "MECHANICAL_LIFE_UPDATE_TYPE", length = 10)
    private String mechanicalLifeUpdateType;
    @Column(name = "MECHANICAL_LIFE_UPDATE_VALUE")
    private Long mechanicalLifeUpdateValue;
    @Column(name = "HANDLING_LIFE_UPDATE_TYPE", length = 10)
    private String handlingLifeUpdateType;
    @Column(name = "HANDLING_LIFE_UPDATE_VALUE")
    private Long handlingLifeUpdateValue;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "DATE_OF_INV_MAN_REC_SHI", length = 8)
    private Date dateOfInvManRecShi;
    @Column(name = "SHELF_LIFE_CALC_DATE_TYPE", length = 20)
    private String shelfLifeCalcDateType;
    @Column(name = "LAUNCHED_FROM_HEADER", length = 1)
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