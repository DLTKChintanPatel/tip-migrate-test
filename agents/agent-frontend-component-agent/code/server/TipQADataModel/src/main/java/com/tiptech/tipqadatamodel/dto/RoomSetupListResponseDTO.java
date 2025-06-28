// LINT_TAG 2C8A387FA4C4CB429BCC105A0F3D94986B38439DB8AC6A456FD11D00EA8BCB6D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmRoomSetup;
import java.util.List;

/**
 *
 * @author rs
 */
public class RoomSetupListResponseDTO extends BaseDTO {
    private List<TmRoomSetup> roomSetupList;

    public List<TmRoomSetup> getRoomSetupList() {
        return roomSetupList;
    }

    public void setRoomSetupList(List<TmRoomSetup> roomSetupList) {
        this.roomSetupList = roomSetupList;
    }
}
