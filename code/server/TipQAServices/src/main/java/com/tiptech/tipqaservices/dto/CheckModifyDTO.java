// LINT_TAG F35728AF11131D8DCCC32D3F89C3DF77E16AE1FFEC41D6FD216186036B4238E7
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
