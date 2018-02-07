/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class ReassignSiRequestDTO  extends SiBaseDTO{
    private String supplierNumber;
    private String newSiWhoResp;
    private boolean isSupplier;

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getNewSiWhoResp() {
        return newSiWhoResp;
    }

    public void setNewSiWhoResp(String newSiWhoResp) {
        this.newSiWhoResp = newSiWhoResp;
    }
    
    public boolean isIsSupplier() {
        return isSupplier;
    }

    public void setIsSupplier(boolean isSupplier) {
        this.isSupplier = isSupplier;
    }
    
}
