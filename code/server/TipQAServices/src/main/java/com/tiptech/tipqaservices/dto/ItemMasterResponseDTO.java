// LINT_TAG 89EA5454408AA733A22C0A54BFF4FBCBB4D00633C36B35EBAB0511D6C3B18878
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class ItemMasterResponseDTO extends BaseDTO {

    private GItemMaster itemMaster;

    public ItemMasterResponseDTO () {
    }

    public GItemMaster getItemMaster () {
        return itemMaster;
    }

    public void setItemMaster ( GItemMaster itemMaster ) {
        this.itemMaster = itemMaster;
    }

    @Override
    public String toString() {
        return "ItemMasterResponseDTO{" + "itemMaster=" + itemMaster + '}';
    }
    
    

}
