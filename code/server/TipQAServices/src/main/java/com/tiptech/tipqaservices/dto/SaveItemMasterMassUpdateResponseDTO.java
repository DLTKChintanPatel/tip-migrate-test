// LINT_TAG 1258574C97CDD64F210F1B7331C6922655A19E219E0EC200DD7F8A4B80CCA78E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SaveItemMasterMassUpdateResponseDTO extends BaseDTO{
    private List<GItemMaster> itemMasterList;

    public List<GItemMaster> getItemMasterList() {
        return itemMasterList;
    }

    public void setItemMasterList(List<GItemMaster> itemMasterList) {
        this.itemMasterList = itemMasterList;
    }
    
    
    
}
