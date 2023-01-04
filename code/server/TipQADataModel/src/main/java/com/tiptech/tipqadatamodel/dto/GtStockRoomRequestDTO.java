// LINT_TAG 521D72FCE57C52EEC2A2F9C071292DC13180D9D501E4AAD36E14567D1E3DA781
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author SriHarsha
 */
public class GtStockRoomRequestDTO extends BaseRequestDTO {
    
     private String stockRoom;
     private String stockRoomDesc;
     private String empNumScanOnly;
     private String businessUnit;
     private String RStatus;
     private boolean isNew;

     private boolean currentBUOnly;

    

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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }   
    
    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isCurrentBUOnly() {
        return currentBUOnly;
    }

    public void setCurrentBUOnly(boolean currentBUOnly) {
        this.currentBUOnly = currentBUOnly;
    }
}
