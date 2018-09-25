// LINT_TAG 30B1AE1D330736D3814F978545E64583E798AA3EE850BE37DEAF165226421AEE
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
