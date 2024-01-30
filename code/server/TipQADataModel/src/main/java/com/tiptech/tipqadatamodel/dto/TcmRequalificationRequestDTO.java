// LINT_TAG 35403FE7456FAE1D4D962FEC91A81FC04CDA3D857BFCA302AF2A95D7955E48C3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.TcmInventoryRequalification;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;
import lombok.Getter;
import lombok.Setter;

/**
 *
 * @author rafiul
 */
@Getter
@Setter
public class TcmRequalificationRequestDTO extends BaseRequestDTO implements Serializable {
    private TcmInventoryRequalification requalificationRecord;
    private String commentText;
    private boolean commentUpdated;
    private Boolean checkUncured;
    private Boolean updateUncured;
    
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date newShelfLifeWipExpirationDate;
    private Long remainingRoomMinutesUpdate;
    private String newInvnStatus;
    private Long attachmentGroup;
    @Getter
    private BigDecimal newRemainingContainerQty;
    @Getter
    private BigDecimal remainingContainerQtyUpdate;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date newStorageLifeExpirationDate;
    private Long newRemainingHandlingLifeMinutes;
    private Long remainingHandlingLifeMinutesUpdate;
    
    public Date getNewShelfLifeWipExpirationDate() {
        return newShelfLifeWipExpirationDate;
    }

    public void setNewShelfLifeWipExpirationDate(Date newShelfLifeWipExpirationDate) {
        this.newShelfLifeWipExpirationDate = newShelfLifeWipExpirationDate;
    }

    public TcmInventoryRequalification getRequalificationRecord() {
        return requalificationRecord;
    }

    public void setRequalificationRecord(TcmInventoryRequalification requalificationRecord) {
        this.requalificationRecord = requalificationRecord;
    }

    public Boolean getCheckUncured() {
        return checkUncured;
    }

    public void setCheckUncured(Boolean checkUncured) {
        this.checkUncured = checkUncured;
    }

    public Boolean getUpdateUncured() {
        return updateUncured;
    }

    public void setUpdateUncured(Boolean updateUncured) {
        this.updateUncured = updateUncured;
    }

    public Long getRemainingRoomMinutesUpdate() {
        return remainingRoomMinutesUpdate;
    }

    public void setRemainingRoomMinutesUpdate(Long remainingRoomMinutesUpdate) {
        this.remainingRoomMinutesUpdate = remainingRoomMinutesUpdate;
    }

    public String getNewInvnStatus() {
        return newInvnStatus;
    }

    public void setNewInvnStatus(String newInvnStatus) {
        this.newInvnStatus = newInvnStatus;
    }

    public Long getAttachmentGroup() {
        return attachmentGroup;
    }

    public void setAttachmentGroup(Long attachmentGroup) {
        this.attachmentGroup = attachmentGroup;
    }

    public void setNewRemainingContainerQty(BigDecimal newRemainingContainerQty) {
        this.newRemainingContainerQty = newRemainingContainerQty;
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
}
