// LINT_TAG 5223B4545409C53140A9A0B70F95B33C6A94E26871ED5F6F864FDC9009E8CCB0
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
