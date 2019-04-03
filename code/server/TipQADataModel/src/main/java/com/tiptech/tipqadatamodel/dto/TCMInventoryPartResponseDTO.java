// LINT_TAG E5025DF3EB5395B2BBCC8D3EB2287D6E4F8FD41E284692B30F5862A05CE621FD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rafiul
 */
public class TCMInventoryPartResponseDTO extends BaseDTO {
    String partPlanner;
    String partBuyer;
    String partDesc;
    String supplierName;
    long shelfLife;
    String msdsNumber;

    public TCMInventoryPartResponseDTO() {
    }

    public TCMInventoryPartResponseDTO(String partPlanner, String partBuyer, String partDesc, String supplierName, long shelfLife, String msdsNumber) {
        this.partPlanner = partPlanner;
        this.partBuyer = partBuyer;
        this.partDesc = partDesc;
        this.supplierName = supplierName;
        this.shelfLife = shelfLife;
        this.msdsNumber = msdsNumber;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public long getShelfLife() {
        return shelfLife;
    }

    public void setShelfLife(long shelfLife) {
        this.shelfLife = shelfLife;
    }

    public String getMsdsNumber() {
        return msdsNumber;
    }

    public void setMsdsNumber(String msdsNumber) {
        this.msdsNumber = msdsNumber;
    }
}
