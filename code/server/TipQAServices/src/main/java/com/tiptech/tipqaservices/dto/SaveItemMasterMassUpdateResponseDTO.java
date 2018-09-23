// LINT_TAG B23BE55D0B5E941B1D0B174572FD02DB28AE7E2FB197183CEB731FAF9C4AF3E9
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
