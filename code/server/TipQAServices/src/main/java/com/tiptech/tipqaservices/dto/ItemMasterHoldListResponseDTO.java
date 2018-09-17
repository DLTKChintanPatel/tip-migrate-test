/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMasterHold;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class ItemMasterHoldListResponseDTO extends BaseDTO{
    private List<GItemMasterHold> gItemMasterHoldList;

    public List<GItemMasterHold> getgItemMasterHoldList() {
        return gItemMasterHoldList;
    }

    public void setgItemMasterHoldList(List<GItemMasterHold> gItemMasterHoldList) {
        this.gItemMasterHoldList = gItemMasterHoldList;
    }


    
}
