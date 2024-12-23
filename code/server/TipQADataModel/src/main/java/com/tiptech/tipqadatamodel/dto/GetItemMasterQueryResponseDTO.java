// LINT_TAG 1C6D970D2B9A6A74E5C8BD436E6683631B253972B912E573134542D02BC294C9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetItemMasterQueryResponseDTO extends BaseDTO{

    private List<GetItemMasterQueryResponseObject> itemMasterList;

    private Long totalCount;

    public List<GetItemMasterQueryResponseObject> getItemMasterList() {
        return itemMasterList;
    }

    public void setItemMasterList(List<GetItemMasterQueryResponseObject> itemMasterList) {
        this.itemMasterList = itemMasterList;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }

    @Override
    public String toString() {
        return "GetItemMasterQueryResponseDTO{" + "itemMasterList=" + itemMasterList + '}';
    }
    
}
