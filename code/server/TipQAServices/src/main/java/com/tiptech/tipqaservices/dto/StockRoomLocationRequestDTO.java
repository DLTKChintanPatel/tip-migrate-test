/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author mob
 */
public class StockRoomLocationRequestDTO extends BaseRequestDTO {
    
    private String stockRoom;
    private String gType;

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getgType() {
        return gType;
    }

    public void setgType(String gType) {
        this.gType = gType;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getStockRoom() == null || this.getgType() == null) {
            String message = "Stock Room Location request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nStock Room : " + getStockRoom()
                    + ":\nGT Type : " + getgType();
            throw new IllegalArgumentException(message);            
        }
        result = true;

        return result;
    }

}
