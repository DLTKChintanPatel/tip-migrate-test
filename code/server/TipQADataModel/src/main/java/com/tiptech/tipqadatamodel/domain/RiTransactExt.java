// LINT_TAG B6A2F7FA4EEF3F810B444BA5F78DD0CDB228DA569577DB472B44C2BF70CF4821
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author rafiul
 */
public class RiTransactExt extends DomainBase{
    private long riTransactPk;
    private String inventoryItemNumber;
    private String businessUnit;

    public RiTransactExt() {
    }

    public RiTransactExt(long riTransactPk, String inventoryItemNumber, String businessUnit) {
        this.riTransactPk = riTransactPk;
        this.inventoryItemNumber = inventoryItemNumber;
        this.businessUnit = businessUnit;
    }

    public long getRiTransactPk() {
        return riTransactPk;
    }

    public void setRiTransactPk(long riTransactPk) {
        this.riTransactPk = riTransactPk;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
