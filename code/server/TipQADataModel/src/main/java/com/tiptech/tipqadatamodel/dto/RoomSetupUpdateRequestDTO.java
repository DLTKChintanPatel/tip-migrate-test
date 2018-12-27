// LINT_TAG 2E3D80F77D57B274452D5EA34D9A89A6797771938D0492B971B82ECEA124D21B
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
