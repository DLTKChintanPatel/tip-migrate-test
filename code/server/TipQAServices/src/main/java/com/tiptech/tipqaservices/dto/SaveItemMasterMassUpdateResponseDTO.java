// LINT_TAG 1907C9705C27E46715B26ADEEC69FD369F3D1C517A4188E5C3FBE71476B92A86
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
