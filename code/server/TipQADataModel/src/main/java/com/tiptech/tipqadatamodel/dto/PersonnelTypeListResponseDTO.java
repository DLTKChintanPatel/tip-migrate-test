// LINT_TAG 34447A0ED512632312D08E812E0EBA4A61504CA791439FCFD4EF5FD98939B07D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmPersonnelType;
import java.util.List;

/**
 *
 * @author rs
 */
public class PersonnelTypeListResponseDTO extends BaseDTO{
    private List<TmPersonnelType> personnelTypeList;

    public List<TmPersonnelType> getPersonnelTypeList() {
        return personnelTypeList;
    }

    public void setPersonnelTypeList(List<TmPersonnelType> personnelTypeList) {
        this.personnelTypeList = personnelTypeList;
    }
}
