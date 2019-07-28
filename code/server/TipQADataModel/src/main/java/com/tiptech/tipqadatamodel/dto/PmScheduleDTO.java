// LINT_TAG F96ACFCDC8BA6361F1779A6C43B1E25D38B243772A4C0AB3B3E4C428C31F0096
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
public class PmScheduleDTO {
    private String gType;
    private String stockRoom;
    private String location;
    private String locationDesc;

    public PmScheduleDTO() {
    }
    
    public PmScheduleDTO(String gType, String stockRoom, String location) {
        this.gType = gType;
        this.stockRoom = stockRoom;
        this.location = location;
    }

    public PmScheduleDTO(Object item[]) {
        this.gType = (String)item[0];
        this.stockRoom = (String)item[1];
        this.location = (String)item[2];
        this.locationDesc = (String)item[3];
    }

    public String getLocationDesc() {
        return locationDesc;
    }

    public void setLocationDesc(String locationDesc) {
        this.locationDesc = locationDesc;
    }

    public String getgType() {
        return gType;
    }

    public void setgType(String gType) {
        this.gType = gType;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }
}
