// LINT_TAG DA8FE8FD37F38C18EAB68D6A0DB72756F08075A24C96441E33CF3785AC732516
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
