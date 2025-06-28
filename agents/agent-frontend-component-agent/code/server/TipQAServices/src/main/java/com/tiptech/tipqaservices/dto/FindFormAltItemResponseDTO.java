/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GAltItem;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormAltItemResponseDTO extends BaseDTO{
    
    private List<GAltItem> altItemList;

    public List<GAltItem> getAltItemList() {
        return altItemList;
    }

    public void setAltItemList(List<GAltItem> altItemList) {
        this.altItemList = altItemList;
    }
    
}
