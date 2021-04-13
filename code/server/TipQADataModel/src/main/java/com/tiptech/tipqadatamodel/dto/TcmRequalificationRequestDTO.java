// LINT_TAG FD1487762AA65715832CA6BB99EE1D9DBF781365FCDECCDD5A52995A9E162C29
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.TcmInventoryRequalification;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import lombok.Getter;
import lombok.Setter;

/**
 *
 * @author rafiul
 */
@Getter
@Setter
public class TcmRequalificationRequestDTO extends BaseRequestDTO {
    private TcmInventoryRequalification requalificationRecord;
    private String commentText;
    private boolean commentUpdated;
    private Boolean checkUncured;
    private Boolean updateUncured;
    
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date newShelfLifeWipExpirationDate;
    private Long remainingRoomMinutesUpdate;
    private String newInvnStatus;
    private Long attachmentGroup;
    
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
}
