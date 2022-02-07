// LINT_TAG E57F9B82ACCEF1CC35D42B1DC6DC9BA79132335DC476E3CC61019706B78917A1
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
    private boolean isReactivating;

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

    public boolean getIsReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean reactivating) {
        isReactivating = reactivating;
    }
}
