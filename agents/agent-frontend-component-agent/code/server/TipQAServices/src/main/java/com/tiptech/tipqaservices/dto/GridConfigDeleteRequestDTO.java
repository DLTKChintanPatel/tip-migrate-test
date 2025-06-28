/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import static java.util.Objects.isNull;


public class GridConfigDeleteRequestDTO {
    
    private long gUserSettingsPk;

    public long getgUserSettingsPk() {
        return gUserSettingsPk;
    }

    public void setgUserSettingsPk(long gUserSettingsPk) {
        this.gUserSettingsPk = gUserSettingsPk;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getgUserSettingsPk() == 0 || isNull(this.getgUserSettingsPk())) {
            String message = "Config Delete request expects a value for the following : \nReceived the values :\nUser Settings : " + getgUserSettingsPk();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
