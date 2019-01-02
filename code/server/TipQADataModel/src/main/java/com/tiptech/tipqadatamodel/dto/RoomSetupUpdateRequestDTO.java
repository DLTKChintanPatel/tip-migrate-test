// LINT_TAG CD57EAAD52CB31F15998B7F8BEEE261997F4E282C608D1CD3C622360175A5412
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
}
