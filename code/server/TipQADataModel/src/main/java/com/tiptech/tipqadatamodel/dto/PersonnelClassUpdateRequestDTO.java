// LINT_TAG D3CE36E920713CEDEFEDF5B1109B203F0814EA9D804CFD6C1AE62F54952C600A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmPersonnelClass;

/**
 *
 * @author rs
 */
public class PersonnelClassUpdateRequestDTO extends BaseRequestDTO{
    private TmPersonnelClass personnelClassRecord;
    private Boolean isNew;

    public TmPersonnelClass getPersonnelClassRecord() {
        return personnelClassRecord;
    }

    public void setPersonnelClassRecord(TmPersonnelClass personnelClassRecord) {
        this.personnelClassRecord = personnelClassRecord;
    }

    public Boolean getIsNew() {
        return isNew;
    }

    public void setIsNew(Boolean isNew) {
        this.isNew = isNew;
    }
}
