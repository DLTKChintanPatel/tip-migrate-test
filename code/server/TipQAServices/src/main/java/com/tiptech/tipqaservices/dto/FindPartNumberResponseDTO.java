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
public class FindPartNumberResponseDTO extends BaseDTO{
    private List<GItemMaster> gItemMasterList;

    public List<GItemMaster> getgItemMasterList() {
        return gItemMasterList;
    }

    public void setgItemMasterList(List<GItemMaster> gItemMasterList) {
        this.gItemMasterList = gItemMasterList;
    }

    @Override
    public String toString() {
        return "FindPartNumberResponseDTO{" + "gItemMasterList=" + gItemMasterList + '}';
    }
    
    
}
