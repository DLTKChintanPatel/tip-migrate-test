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
public class SupplierBySiteCodeDTO {
    
    String activateSupplierBySiteCode;
    String buIsMaster;

    public String getActivateSupplierBySiteCode() {
        return activateSupplierBySiteCode;
    }

    public void setActivateSupplierBySiteCode(String activateSupplierBySiteCode) {
        this.activateSupplierBySiteCode = activateSupplierBySiteCode;
    }

    public String getBuIsMaster() {
        return buIsMaster;
    }

    public void setBuIsMaster(String buIsMaster) {
        this.buIsMaster = buIsMaster;
    }

    public String getParentBU() {
        return parentBU;
    }

    public void setParentBU(String parentBU) {
        this.parentBU = parentBU;
    }
    String parentBU;
            
    
}
