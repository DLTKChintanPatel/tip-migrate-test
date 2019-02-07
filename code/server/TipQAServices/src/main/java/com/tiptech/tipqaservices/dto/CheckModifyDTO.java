// LINT_TAG F7A09B7012F66467BD2DD5E610E210B45365B087E7F4C1A5E44713F875E0E081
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
