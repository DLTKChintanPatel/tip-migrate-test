// LINT_TAG 9802AA7196F0F0ACE0A15337ED7501DB60E2819A43F8CF3FA5FF18C88C047B4D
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
     private String status;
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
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
