// LINT_TAG 9A22527D9D5E68D9875756DD454A79949EBE4472B43F4B3F181849C41F77DAEC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author CSD5597
 */
public class ReassignDmResponseDTO extends BaseDTO{
    
   private  DmDocument  dmDocument;

    public DmDocument getDmDocument() {
        return dmDocument;
    }

    public void setDmDocument(DmDocument dmDocument) {
        this.dmDocument = dmDocument;
    }
   
}
