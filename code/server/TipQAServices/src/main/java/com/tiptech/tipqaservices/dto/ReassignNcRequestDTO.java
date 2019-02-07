// LINT_TAG 9A238FD38D04CD78A7A0C78DFBA9F7930C0EB8BC7700F7F169A30E519953A772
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

    @Override
    public String toString() {
        return "ReassignNcRequestDTO{" + "supplierNumber=" + supplierNumber + ", reassignComntText=" + reassignComntText + ", newNcWhoResp=" + newNcWhoResp + ", isSupplier=" + isSupplier + '}';
    }
 
}
