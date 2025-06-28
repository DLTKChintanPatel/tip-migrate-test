// LINT_TAG BDBCF40B10A8E7B1380DBFA5CCBBBAF2586A52A741B1D683252122F097AD069E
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
public class FindFormPoListResponseDTO extends BaseDTO{
    private List<RiPoLineItemDTO> PoLineItemList;
    private Long totalCount;

    public List<RiPoLineItemDTO> getPoLineItemList() {
        return PoLineItemList;
    }

    public void setPoLineItemList(List<RiPoLineItemDTO> PoLineItemList) {
        this.PoLineItemList = PoLineItemList;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }
}
