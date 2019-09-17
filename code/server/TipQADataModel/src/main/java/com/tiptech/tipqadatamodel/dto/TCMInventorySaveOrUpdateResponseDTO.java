// LINT_TAG A6E769E313A0E6E8FC665BD35BE0A0E0E139476247F0646B4785854DB6320DB2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TcmInventory;

/**
 *
 * @author rafiul
 */
public class TCMInventorySaveOrUpdateResponseDTO extends BaseDTO {
    private TcmInventory inventory;

    public TCMInventorySaveOrUpdateResponseDTO() {
    }

    public TCMInventorySaveOrUpdateResponseDTO(TcmInventory inventory) {
        this.inventory = inventory;
    }

    public TcmInventory getInventory() {
        return inventory;
    }

    public void setInventory(TcmInventory inventory) {
        this.inventory = inventory;
    }
}
