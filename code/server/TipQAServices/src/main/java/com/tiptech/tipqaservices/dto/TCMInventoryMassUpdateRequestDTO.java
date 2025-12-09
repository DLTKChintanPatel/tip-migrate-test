// LINT_TAG 1EB8BF053EA3DF67EC453BC9DDF1A812369FCE03F32830A210A1660E183C5DC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.domain.TcmInventoryRequalification;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class TCMInventoryMassUpdateRequestDTO extends BaseRequestDTO{
    private String newInvnStatus;
    private String massComments;
    private Long attachmentGroup;
    private List<String> inverntoryList;
    private List<Long> inverntoryPkList;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date newShelfLifeExpirationDate;
    private Long newRemainingRoomMinutes;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date newShelfLifeWipExpirationDate;
    private Long remainingRoomMinutesUpdate;
    private String massUpdateType;
    private boolean commentUpdated;
    private String preReleaseNumber;
    private String clearPreReleaseNumber;
    private String shelfLifeCalcDateType;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date manufactureDate;
    private BigDecimal newRemainingContainerQty;
    private BigDecimal remainingContainerQtyUpdate;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date newStorageLifeExpirationDate;
    private Long newRemainingHandlingLifeMinutes;
    private Long remainingHandlingLifeMinutesUpdate;
    private String massReasonForAdjustmentOfContainerQty;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date manufactureDateToCalculateShelfExpDate;
    private Long newMechanicalLifeMinutes;
    private Long newHandlingLifeMinutes;
    private Long newAccumulatedTime;
    private Long newStagingLifeMinutes;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date newLifeLimitExpDate;
    private TcmInventoryRequalification enhancedRequalificationFields;

    public String getNewInvnStatus(){
        return newInvnStatus;
    }

    public void setNewInvnStatus(String newInvnStatus) {
        this.newInvnStatus = newInvnStatus;
    }

    public String getMassComments() {
        return massComments;
    }

    public void setMassComments(String massComments) {
        this.massComments = massComments;
    }

    public List<String> getInverntoryList() {
        return inverntoryList;
    }

    public void setInverntoryList(List<String> inverntoryList) {
        this.inverntoryList = inverntoryList;
    }

    public Long getAttachmentGroup() {
        return attachmentGroup;
    }

    public void setAttachmentGroup(Long attachmentGroup) {
        this.attachmentGroup = attachmentGroup;
    }

    public List<Long> getInverntoryPkList() {
        return inverntoryPkList;
    }

    public void setInverntoryPkList(List<Long> inverntoryPkList) {
        this.inverntoryPkList = inverntoryPkList;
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

    public Date getNewShelfLifeWipExpirationDate() {
        return newShelfLifeWipExpirationDate;
    }

    public void setNewShelfLifeWipExpirationDate(Date newShelfLifeWipExpirationDate) {
        this.newShelfLifeWipExpirationDate = newShelfLifeWipExpirationDate;
    }

    public Long getRemainingRoomMinutesUpdate() {
        return remainingRoomMinutesUpdate;
    }

    public void setRemainingRoomMinutesUpdate(Long remainingRoomMinutesUpdate) {
        this.remainingRoomMinutesUpdate = remainingRoomMinutesUpdate;
    }

    public String getMassUpdateType() {
        return massUpdateType;
    }

    public void setMassUpdateType(String massUpdateType) {
        this.massUpdateType = massUpdateType;
    }

    public boolean getCommentUpdated() {
        return commentUpdated;
    }

    public void setCommentUpdated(boolean commentUpdated) {
        this.commentUpdated = commentUpdated;
    }

    public String getPreReleaseNumber() {
        return preReleaseNumber;
    }

    public void setPreReleaseNumber(String preReleaseNumber) {
        this.preReleaseNumber = preReleaseNumber;
    }

    public String getClearPreReleaseNumber() {
        return clearPreReleaseNumber;
    }

    public void setClearPreReleaseNumber(String clearPreReleaseNumber) {
        this.clearPreReleaseNumber = clearPreReleaseNumber;
    }

    public String getShelfLifeCalcDateType() {
        return shelfLifeCalcDateType;
    }

    public void setShelfLifeCalcDateType(String shelfLifeCalcDateType) {
        this.shelfLifeCalcDateType = shelfLifeCalcDateType;
    }

    public Date getManufactureDate() {
        return manufactureDate;
    }

    public void setManufactureDate(Date manufactureDate) {
        this.manufactureDate = manufactureDate;
    }

    public BigDecimal getNewRemainingContainerQty() {
        return newRemainingContainerQty;
    }

    public void setNewRemainingContainerQty(BigDecimal newRemainingContainerQty) {
        this.newRemainingContainerQty = newRemainingContainerQty;
    }

    public BigDecimal getRemainingContainerQtyUpdate() {
        return remainingContainerQtyUpdate;
    }

    public void setRemainingContainerQtyUpdate(BigDecimal remainingContainerQtyUpdate) {
        this.remainingContainerQtyUpdate = remainingContainerQtyUpdate;
    }

    public Date getNewStorageLifeExpirationDate() {
        return newStorageLifeExpirationDate;
    }

    public void setNewStorageLifeExpirationDate(Date newStorageLifeExpirationDate) {
        this.newStorageLifeExpirationDate = newStorageLifeExpirationDate;
    }

    public Long getNewRemainingHandlingLifeMinutes() {
        return newRemainingHandlingLifeMinutes;
    }

    public void setNewRemainingHandlingLifeMinutes(Long newRemainingHandlingLifeMinutes) {
        this.newRemainingHandlingLifeMinutes = newRemainingHandlingLifeMinutes;
    }

    public Long getRemainingHandlingLifeMinutesUpdate() {
        return remainingHandlingLifeMinutesUpdate;
    }

    public void setRemainingHandlingLifeMinutesUpdate(Long remainingHandlingLifeMinutesUpdate) {
        this.remainingHandlingLifeMinutesUpdate = remainingHandlingLifeMinutesUpdate;
    }

    public String getMassReasonForAdjustmentOfContainerQty() {
        return massReasonForAdjustmentOfContainerQty;
    }

    public void setMassReasonForAdjustmentOfContainerQty(String massReasonForAdjustmentOfContainerQty) {
        this.massReasonForAdjustmentOfContainerQty = massReasonForAdjustmentOfContainerQty;
    }

    public Date getManufactureDateToCalculateShelfExpDate() {
        return manufactureDateToCalculateShelfExpDate;
    }

    public void setManufactureDateToCalculateShelfExpDate(Date manufactureDateToCalculateShelfExpDate) {
        this.manufactureDateToCalculateShelfExpDate = manufactureDateToCalculateShelfExpDate;
    }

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

    public Date getNewLifeLimitExpDate() {
        return newLifeLimitExpDate;
    }

    public void setNewLifeLimitExpDate(Date newLifeLimitExpDate) {
        this.newLifeLimitExpDate = newLifeLimitExpDate;
    }

    public TcmInventoryRequalification getEnhancedRequalificationFields() {
        return enhancedRequalificationFields;
    }

    public void setEnhancedRequalificationFields(TcmInventoryRequalification enhancedRequalificationFields) {
        this.enhancedRequalificationFields = enhancedRequalificationFields;
    }
}
