// LINT_TAG 5A37ABEEB4B07B0E45DB188973AC6A29E2C63D592D82E3271398D5CAD783863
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
public class RoomSetupUpdateResponseDTO extends BaseDTO{
    private TmRoomSetup roomSetupRecord;

    public TmRoomSetup getRoomSetupRecord() {
        return roomSetupRecord;
    }

    public void setRoomSetupRecord(TmRoomSetup roomSetupRecord) {
        this.roomSetupRecord = roomSetupRecord;
    }
}
