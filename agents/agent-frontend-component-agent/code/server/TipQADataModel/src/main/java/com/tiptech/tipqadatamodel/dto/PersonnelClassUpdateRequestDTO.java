// LINT_TAG 6975F21C1317EF3DD5177B0C9F22EDC60A6BBACACB9E99B85ED5AF8C977A9B83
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
    private boolean reactivating;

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

    public boolean isReactivating() {
        return reactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.reactivating = reactivating;
    }
}
