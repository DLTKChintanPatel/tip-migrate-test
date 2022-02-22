// LINT_TAG BEDCDEE9455D87C70BC37479ACDFA2E3B2D7579B6B8EDA303898F177FE2AC8D9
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
    private boolean reactivating;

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

    public boolean isReactivating() {
        return reactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.reactivating = reactivating;
    }
}
