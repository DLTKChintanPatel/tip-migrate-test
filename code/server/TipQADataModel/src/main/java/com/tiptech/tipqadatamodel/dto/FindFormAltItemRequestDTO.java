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
public class FindFormAltItemRequestDTO extends BaseRequestDTO{
    private String partNumber;
    private String preferredPart;
    private String supplier;
    private String supplierPartNumber;
    private String supplierPartRev;
    private String manufacturer;
    private String mfgPartNumber;
    private String mfgPartRev;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPreferredPart() {
        return preferredPart;
    }

    public void setPreferredPart(String preferredPart) {
        this.preferredPart = preferredPart;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSupplierPartNumber() {
        return supplierPartNumber;
    }

    public void setSupplierPartNumber(String supplierPartNumber) {
        this.supplierPartNumber = supplierPartNumber;
    }

    public String getSupplierPartRev() {
        return supplierPartRev;
    }

    public void setSupplierPartRev(String supplierPartRev) {
        this.supplierPartRev = supplierPartRev;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getMfgPartRev() {
        return mfgPartRev;
    }

    public void setMfgPartRev(String mfgPartRev) {
        this.mfgPartRev = mfgPartRev;
    }
    
}
