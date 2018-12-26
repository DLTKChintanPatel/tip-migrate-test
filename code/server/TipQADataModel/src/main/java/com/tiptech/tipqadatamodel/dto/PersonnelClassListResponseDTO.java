// LINT_TAG 26AF4E52E3283A4540D48DC8E8B3D2537F478CD7516E7CF77B1E23EC9E3FCF7A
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
