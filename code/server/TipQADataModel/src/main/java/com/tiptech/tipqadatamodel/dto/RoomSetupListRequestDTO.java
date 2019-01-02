// LINT_TAG 1724B488F14D8C955400630785786822AF3A321BF7C6C7DF0E58FA724AFF590A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class RoomSetupListRequestDTO extends BaseRequestDTO{
    private String roomSetup;
    private String roomSetupDesc;

    public String getRoomSetup() {
        return roomSetup;
    }

    public void setRoomSetup(String roomSetup) {
        this.roomSetup = roomSetup;
    }

    public String getRoomSetupDesc() {
        return roomSetupDesc;
    }

    public void setRoomSetupDesc(String roomSetupDesc) {
        this.roomSetupDesc = roomSetupDesc;
    }
    
}
