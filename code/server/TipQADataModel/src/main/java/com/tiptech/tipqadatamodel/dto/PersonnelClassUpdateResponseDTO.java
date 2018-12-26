// LINT_TAG 46F1D29F4D45E4CB4D8508EEBE1390AA1E353E75E3A58F9FEDBF5F3F439AD2CC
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
