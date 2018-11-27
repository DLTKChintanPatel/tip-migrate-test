// LINT_TAG F0FE25CD3607CBAD244EC9C2EC7FD6A36E20872A2C67F9B7BEF1E42759DAE320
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
}
