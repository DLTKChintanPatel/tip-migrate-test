// LINT_TAG D16C39DCB674071B8991E54C82E065A2740454E67487F013014F09559DE7BFC7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class ReassignNcRequestDTO extends NcBaseDTO{
    private String supplierNumber;
    private String reassignComntText;
    private String newNcWhoResp;
    private boolean isSupplier;
    private String ccLoginId;

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getReassignComntText() {
        return reassignComntText;
    }

    public void setReassignComntText(String reassignComntText) {
        this.reassignComntText = reassignComntText;
    }

    public String getNewNcWhoResp() {
        return newNcWhoResp;
    }

    public void setNewNcWhoResp(String newNcWhoResp) {
        this.newNcWhoResp = newNcWhoResp;
    }

    public boolean isIsSupplier() {
        return isSupplier;
    }

    public void setIsSupplier(boolean isSupplier) {
        this.isSupplier = isSupplier;
    }

    public String getCcLoginId() {
        return ccLoginId;
    }

    public void setCcLoginId(String ccLoginId) {
        this.ccLoginId = ccLoginId;
    }
    
    

    @Override
    public String toString() {
        return "ReassignNcRequestDTO{" + "supplierNumber=" + supplierNumber + ", reassignComntText=" + reassignComntText + ", newNcWhoResp=" + newNcWhoResp + ", isSupplier=" + isSupplier + '}';
    }
 
}
