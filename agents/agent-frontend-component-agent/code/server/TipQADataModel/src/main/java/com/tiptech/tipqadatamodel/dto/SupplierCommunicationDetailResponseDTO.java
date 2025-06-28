/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SrVendorLetterQm;
import com.tiptech.tipqadatamodel.domain.SupplierCommunicationMemo;

/**
 * author: mwi
 */

public class SupplierCommunicationDetailResponseDTO extends BaseDTO{
    private SupplierCommunicationMemo memoText; 
    private SrVendorLetterQm letterSetupQm;

    public SupplierCommunicationMemo getMemoText() {
        return memoText;
    }

    public void setMemoText(SupplierCommunicationMemo memoText) {
        this.memoText = memoText;
    }

    public SrVendorLetterQm getLetterSetupQm() {
        return letterSetupQm;
    }

    public void setLetterSetupQm(SrVendorLetterQm letterSetupQm) {
        this.letterSetupQm = letterSetupQm;
    }
    
}