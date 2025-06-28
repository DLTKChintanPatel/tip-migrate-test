/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.domain.SrVendorLetterQm;

/**
 * author: mwi
 */

public class SupplierCommunicationSaveResponseDTO extends BaseDTO{
    private boolean isSuccess; 
    private SrVendorLetterQm letterSetupQm;
    private SrVendorLetter  letterSetup;

    public boolean isIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

    public SrVendorLetterQm getLetterSetupQm() {
        return letterSetupQm;
    }

    public void setLetterSetupQm(SrVendorLetterQm letterSetupQm) {
        this.letterSetupQm = letterSetupQm;
    }

    public SrVendorLetter getLetterSetup() {
        return letterSetup;
    }

    public void setLetterSetup(SrVendorLetter letterSetup) {
        this.letterSetup = letterSetup;
    }
    
}