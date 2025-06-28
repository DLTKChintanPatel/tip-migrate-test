/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class UserSavedQueryResponseDTO {

    private long GUserSettingsPk;
    private String message;

    public UserSavedQueryResponseDTO() {
    }

    public long getGUserSettingsPk() {
        return GUserSettingsPk;
    }

    public void setGUserSettingsPk(long GUserSettingsPk) {
        this.GUserSettingsPk = GUserSettingsPk;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    
}
