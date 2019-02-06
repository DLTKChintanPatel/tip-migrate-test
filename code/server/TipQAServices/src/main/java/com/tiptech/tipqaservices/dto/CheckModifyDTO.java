// LINT_TAG 51062EF583CEECF14EAA57E7266EC50B2A43C40797748BA0D23BDB0F49618EBE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author tab
 */
public class CheckModifyDTO extends BaseDTO {
    private boolean modifiable;

    public boolean isModifiable() {
        return modifiable;
    }

    public void setModifiable(boolean modifiable) {
        this.modifiable = modifiable;
    }

    @Override
    public String toString() {
        return "CheckModifyDTO{" + "modifiable=" + modifiable + '}';
    }
    
    
    
}
