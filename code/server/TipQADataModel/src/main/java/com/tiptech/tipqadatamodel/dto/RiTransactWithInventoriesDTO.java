// LINT_TAG CD5FB926F1E620ABC0A4517CA9D76E62884F125982C3C37F316F0B532AE5E2D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiTransact;

import java.util.List;

/**
 *
 * @author rafiul
 */
public class RiTransactWithInventoriesDTO extends BaseDTO{
    private RiTransact transact;
    private List<String> inventoryList;

    public RiTransactWithInventoriesDTO() {
    }

    public RiTransact getTransact() {
        return transact;
    }

    public void setTransact(RiTransact transact) {
        this.transact = transact;
    }

    public List<String> getInventoryList() {
        return inventoryList;
    }

    public void setInventoryList(List<String> inventoryList) {
        this.inventoryList = inventoryList;
    }
}
