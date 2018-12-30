/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtInventory;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class GtInventoryResponseDTO extends BaseDTO{
    private GtInventory gtInventory;
    private List<GtInventory> gtInventoryList;

    /**
     * @return the gtInventory
     */
    public GtInventory getGtInventory() {
        return gtInventory;
    }

    /**
     * @param gtInventory the gtInventory to set
     */
    public void setGtInventory(GtInventory gtInventory) {
        this.gtInventory = gtInventory;
    }

    /**
     * @return the gtInventoryList
     */
    public List<GtInventory> getGtInventoryList() {
        return gtInventoryList;
    }

    /**
     * @param gtInventoryList the gtInventoryList to set
     */
    public void setGtInventoryList(List<GtInventory> gtInventoryList) {
        this.gtInventoryList = gtInventoryList;
    }
    
    
}
