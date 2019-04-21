// LINT_TAG 9F8EE313273C36FA1D85F9B5105E46D1CC052918FE6CDB0CE81D93858A629121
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
