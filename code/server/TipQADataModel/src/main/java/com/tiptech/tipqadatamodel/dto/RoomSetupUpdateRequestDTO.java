// LINT_TAG D4925698D206ECE521D22CC773D6B73D78B6BD0A006B89EA0E7560B277F83E1E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmRoomSetup;

/**
 *
 * @author rs
 */
public class RoomSetupUpdateRequestDTO extends BaseRequestDTO {
    private TmRoomSetup roomSetupRecord;
    private boolean isNew;
    private boolean reactivating;

    public TmRoomSetup getRoomSetupRecord() {
        return roomSetupRecord;
    }

    public void setRoomSetupRecord(TmRoomSetup roomSetupRecord) {
        this.roomSetupRecord = roomSetupRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isReactivating() {
        return reactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.reactivating = reactivating;
    }
}
