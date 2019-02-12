// LINT_TAG 1C1247796F96F4A652D7321199C403996EE45A51A29CFB5DF5F074D8E30EC614
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class PartGroupListResponseDTO extends BaseDTO{
    private List<PartGroupDTO> partGroupList;

    public List<PartGroupDTO> getPartGroupList() {
        return partGroupList;
    }

    public void setPartGroupList(List<PartGroupDTO> partGroupList) {
        this.partGroupList = partGroupList;
    }

    @Override
    public String toString() {
        return "PartGroupListResponseDTO{" + "partGroupList=" + partGroupList + '}';
    }
    
}
