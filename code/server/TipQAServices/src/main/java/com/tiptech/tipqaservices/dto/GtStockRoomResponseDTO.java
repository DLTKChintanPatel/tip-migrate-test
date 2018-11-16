/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author SriHarsha
 */
public class GtStockRoomResponseDTO  extends BaseDTO{
    
    private String stockRoom;
     private String stockRoomDesc;
     private String empNumScanOnly;

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getStockRoomDesc() {
        return stockRoomDesc;
    }

    public void setStockRoomDesc(String stockRoomDesc) {
        this.stockRoomDesc = stockRoomDesc;
    }

    public String getEmpNumScanOnly() {
        return empNumScanOnly;
    }

    public void setEmpNumScanOnly(String empNumScanOnly) {
        this.empNumScanOnly = empNumScanOnly;
    }
     
     
    
}
