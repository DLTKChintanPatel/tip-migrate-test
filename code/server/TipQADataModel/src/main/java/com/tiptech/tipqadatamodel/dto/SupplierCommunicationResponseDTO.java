/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import java.util.List;


public class SupplierCommunicationResponseDTO extends BaseDTO{

    private List<SrVendorLetter> letterSetupList;

    public List<SrVendorLetter> getLetterSetupList() {
        return letterSetupList;
    }

    public void setLetterSetupList(List<SrVendorLetter> letterSetupList) {
        this.letterSetupList = letterSetupList;
    }
    
}