/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author mob
 */
public class StockRoomLocationResponseDTO extends BaseDTO {

    private String location;
    private boolean locationDesc;

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public boolean isLocationDesc() {
        return locationDesc;
    }

    public void setLocationDesc(boolean locationDesc) {
        this.locationDesc = locationDesc;
    }
    
}
