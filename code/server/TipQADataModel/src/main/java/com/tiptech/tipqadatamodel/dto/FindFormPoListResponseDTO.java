/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormPoListResponseDTO extends BaseDTO{
    private List<RiPoLineItemDTO> PoLineItemList;

    public List<RiPoLineItemDTO> getPoLineItemList() {
        return PoLineItemList;
    }

    public void setPoLineItemList(List<RiPoLineItemDTO> PoLineItemList) {
        this.PoLineItemList = PoLineItemList;
    }

    
}
