// LINT_TAG 6F04472637F0841F5CD43DF05A6E3547490F1B860EC5D1706E6FDD3841737C80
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
    private boolean allowDelete;

    public boolean isModifiable() {
        return modifiable;
    }

    public void setModifiable(boolean modifiable) {
        this.modifiable = modifiable;
    }

    public boolean isAllowDelete() {
        return allowDelete;
    }

    public void setAllowDelete(boolean allowDelete) {
        this.allowDelete = allowDelete;
    }

    @Override
    public String toString() {
        return "CheckModifyDTO{" +
                "modifiable=" + modifiable +
                ", allowDelete=" + allowDelete +
                '}';
    }
}
