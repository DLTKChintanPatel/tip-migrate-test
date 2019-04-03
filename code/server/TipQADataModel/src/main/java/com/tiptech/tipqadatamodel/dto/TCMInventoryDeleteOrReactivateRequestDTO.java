// LINT_TAG 29A685B2DA99B7D0E73B8C2CF2E1F842FF036A3FC93EDD06EB51F44557315824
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
