// LINT_TAG 77F2D6C1B289B60E0DB1EAF11D57FBFC6AC87E098DB33F499A9D97E14D0626CD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmPersonnelType;

/**
 *
 * @author rs
 */
public class PersonnelTypeUpdateResponseDTO extends BaseDTO{
    private TmPersonnelType personnelType;

    public TmPersonnelType getPersonnelType() {
        return personnelType;
    }

    public void setPersonnelType(TmPersonnelType personnelType) {
        this.personnelType = personnelType;
    }
}
