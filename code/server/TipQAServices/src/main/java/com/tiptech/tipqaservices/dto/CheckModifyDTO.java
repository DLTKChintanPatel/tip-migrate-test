// LINT_TAG 3C70E3C7B5C981B95C7A0B62D0397B7F951F729DABFA6BD675070DA28E8B229A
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
