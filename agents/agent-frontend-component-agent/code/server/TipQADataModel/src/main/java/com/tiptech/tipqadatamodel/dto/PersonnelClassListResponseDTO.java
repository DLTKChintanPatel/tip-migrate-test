// LINT_TAG F2172C962A0E3A6715A22B74824DAE6608836461FC3F4AC429E5010A76F1819D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmPersonnelClass;
import java.util.List;

/**
 *
 * @author rs
 */
public class PersonnelClassListResponseDTO extends BaseDTO{
    private List<TmPersonnelClass> personnelClassList;

    public List<TmPersonnelClass> getPersonnelClassList() {
        return personnelClassList;
    }

    public void setPersonnelClassList(List<TmPersonnelClass> personnelClassList) {
        this.personnelClassList = personnelClassList;
    }
}
