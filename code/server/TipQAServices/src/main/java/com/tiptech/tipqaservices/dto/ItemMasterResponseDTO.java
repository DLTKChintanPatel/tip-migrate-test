// LINT_TAG 8439DEAE2757DB53E55E2D7DEEF47D75CC4441CEF80452EF7E9DCC575E89C334
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class ItemMasterResponseDTO extends BaseDTO {

    private GItemMaster itemMaster;
    private GItemMasterExt itemMasterExt;

    public ItemMasterResponseDTO () {
    }

    public GItemMaster getItemMaster () {
        return itemMaster;
    }

    public void setItemMaster ( GItemMaster itemMaster ) {
        this.itemMaster = itemMaster;
    }

    public GItemMasterExt getItemMasterExt() {
        return itemMasterExt;
    }

    public void setItemMasterExt(GItemMasterExt itemMasterExt) {
        this.itemMasterExt = itemMasterExt;
    }

    @Override
    public String toString() {
        return "ItemMasterResponseDTO{" + "itemMaster=" + itemMaster + '}';
    }
    
    

}
