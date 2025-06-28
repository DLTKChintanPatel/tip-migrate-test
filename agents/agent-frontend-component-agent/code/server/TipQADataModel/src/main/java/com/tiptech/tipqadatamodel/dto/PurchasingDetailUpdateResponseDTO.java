/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiPoLineItem;

/**
 *
 * @author pkk
 */
public class PurchasingDetailUpdateResponseDTO extends BaseDTO {    
    private RiPoLineItem riPoLineItem;

    public RiPoLineItem getRiPoLineItem() {
        return riPoLineItem;
    }

    public void setRiPoLineItem(RiPoLineItem riPoLineItem) {
        this.riPoLineItem = riPoLineItem;
    }
    
}
