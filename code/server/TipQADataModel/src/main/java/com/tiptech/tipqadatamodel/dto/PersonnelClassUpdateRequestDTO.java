// LINT_TAG 70C36B11258D2B6252FD25030AF89A077536FDB08A812E4C6C4A30008E443DAA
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
