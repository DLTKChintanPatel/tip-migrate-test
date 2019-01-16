// LINT_TAG E7FC2AE4E1790621F1440E1EF185D36233C677B1FC90427C82328A6F3006E15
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
