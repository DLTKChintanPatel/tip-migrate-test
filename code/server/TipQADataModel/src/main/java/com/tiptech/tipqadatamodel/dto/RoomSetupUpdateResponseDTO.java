// LINT_TAG FE6589E893CC8C4355427AD54DBB34E5CAE4A53BEAF63A39BD0713D0FB8EA949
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
