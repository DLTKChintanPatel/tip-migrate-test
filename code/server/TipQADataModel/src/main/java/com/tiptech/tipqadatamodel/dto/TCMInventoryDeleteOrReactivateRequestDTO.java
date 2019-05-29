// LINT_TAG 482687EA7835D5254C09BCCBD80C4BCB33497D01740E88B6B9204CB4BE8029C6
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
public class TCMInventoryDeleteOrReactivateRequestDTO extends BaseRequestDTO{
    private long tcmInventoryPk;

    public TCMInventoryDeleteOrReactivateRequestDTO() {
    }

    public TCMInventoryDeleteOrReactivateRequestDTO(long inventoryItemNumber) {
        this.tcmInventoryPk = inventoryItemNumber;
    }

    public long getTcmInventoryPk() {
        return tcmInventoryPk;
    }

    public void setTcmInventoryPk(long inventoryItemNumber) {
        this.tcmInventoryPk = inventoryItemNumber;
    }
}
