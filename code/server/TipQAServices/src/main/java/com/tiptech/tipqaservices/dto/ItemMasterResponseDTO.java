// LINT_TAG 3180F8175B880180A9CE6E9FCE3D05701FAF96A9B32188AD7D26E83340F0DC09
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ItemMasterDTO;

/**
 *
 * @author Paul
 */
public class ItemMasterResponseDTO extends BaseDTO {

    private ItemMasterDTO itemMaster;
    
    public ItemMasterResponseDTO () {
    }

    public ItemMasterDTO getItemMaster () {
        return itemMaster;
    }

    public void setItemMaster ( ItemMasterDTO itemMaster ) {
        this.itemMaster = itemMaster;
    }

    @Override
    public String toString() {
        return "ItemMasterResponseDTO{" + "itemMaster=" + itemMaster + '}';
    }
    
    

}
