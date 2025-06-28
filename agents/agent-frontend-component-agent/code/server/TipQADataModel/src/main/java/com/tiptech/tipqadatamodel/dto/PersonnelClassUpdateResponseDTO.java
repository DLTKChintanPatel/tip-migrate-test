// LINT_TAG 848058D402F36CD8F8B85C656CD4A01627F8A7DE3FB9C5A63B531A47FF50B2FE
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
public class PersonnelClassUpdateResponseDTO extends BaseDTO{
    private TmPersonnelClass personnelClassRecord;

    public TmPersonnelClass getPersonnelClassRecord() {
        return personnelClassRecord;
    }

    public void setPersonnelClassRecord(TmPersonnelClass personnelClassRecord) {
        this.personnelClassRecord = personnelClassRecord;
    }
}
