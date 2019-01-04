// LINT_TAG BE62DE6584EB96B64F2484C1EF949C0CEBA2FE713E859AF1CE6AB448CC42F400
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
public class PersonnelTypeUpdateRequestDTO extends BaseRequestDTO {
    private TmPersonnelType personnelType;
    private boolean isNew;

    public TmPersonnelType getPersonnelType() {
        return personnelType;
    }

    public void setPersonnelType(TmPersonnelType personnelType) {
        this.personnelType = personnelType;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
