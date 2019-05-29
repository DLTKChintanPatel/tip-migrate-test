// LINT_TAG 268853D5989C1045FE8DB7D8A8F15309B997E0EB075F3D1C3A08E31263C69485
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
public class TCMInventorySaveOrUpdateResponseDTO extends BaseDTO{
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
