// LINT_TAG 84C8DF943EA817711409B3526AA9C1C56006B956354636F8048753EFEE089F3A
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
