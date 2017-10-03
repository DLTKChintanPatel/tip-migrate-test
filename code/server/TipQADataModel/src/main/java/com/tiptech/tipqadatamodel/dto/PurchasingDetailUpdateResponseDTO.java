/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author pkk
 */
public class PurchasingDetailUpdateResponseDTO extends BaseDTO {
    private long purchaseNotesMtsn;

    public long getPurchaseNotesMtsn() {
        return purchaseNotesMtsn;
    }

    public void setPurchaseNotesMtsn(long purchaseNotesMtsn) {
        this.purchaseNotesMtsn = purchaseNotesMtsn;
    }
    
    
}
