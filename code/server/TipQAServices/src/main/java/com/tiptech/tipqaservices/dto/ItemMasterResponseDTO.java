// LINT_TAG 586DA45C6D68E93D812DC7B9BD1F4F1A0A2AEBF50EA9856B04CC103854C2F4F8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ImCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ItemMasterDTO;

import java.util.List;

/**
 *
 * @author Paul
 */
public class ItemMasterResponseDTO extends BaseDTO {

    private ItemMasterDTO itemMaster;
    private List<ImCustomData> flowableCustomElements;

    public ItemMasterResponseDTO () {
    }

    public ItemMasterDTO getItemMaster () {
        return itemMaster;
    }

    public void setItemMaster ( ItemMasterDTO itemMaster ) {
        this.itemMaster = itemMaster;
    }

    public List<ImCustomData> getFlowableCustomElements() {
        return flowableCustomElements;
    }

    public void setFlowableCustomElements(List<ImCustomData> flowableCustomElements) {
        this.flowableCustomElements = flowableCustomElements;
    }

    @Override
    public String toString() {
        return "ItemMasterResponseDTO{" + "itemMaster=" + itemMaster + '}';
    }



}
