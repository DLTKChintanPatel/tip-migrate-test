// LINT_TAG 9F695B32486F0CD869333FD76CFF8FA3559F3EFF15B5490B72DF8E3D80EF9F6C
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
