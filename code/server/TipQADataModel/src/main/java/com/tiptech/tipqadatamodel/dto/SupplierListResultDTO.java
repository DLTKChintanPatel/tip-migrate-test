/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author rs
 */
public class SupplierListResultDTO {
    
    String supplier;
    String supplierName;
    String supplierStatus;
    String MRPStatus;
    String parentSupplierID;
    Date lastReceipt;
    String businessUnit;
    String laborType;

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getMRPStatus() {
        return MRPStatus;
    }

    public void setMRPStatus(String MRPStatus) {
        this.MRPStatus = MRPStatus;
    }

    public String getParentSupplierID() {
        return parentSupplierID;
    }

    public void setParentSupplierID(String parentSupplierID) {
        this.parentSupplierID = parentSupplierID;
    }

    public Date getLastReceipt() {
        return lastReceipt;
    }

    public void setLastReceipt(Date lastReceipt) {
        this.lastReceipt = lastReceipt;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLaborType() {
        return laborType;
    }

    public void setLaborType(String laborType) {
        this.laborType = laborType;
    }
    
    
}
