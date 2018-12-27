// LINT_TAG AC99AD7160045B59676E2BA71D6ED201C5AC585AC37E6F84EC24AD80F1D798FA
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
