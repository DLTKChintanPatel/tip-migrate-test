// LINT_TAG B7F1B47BB5C96BCF6E7741029DE6C2F8FBCCD49D557387D8F0B20EDEB58D7D6B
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
