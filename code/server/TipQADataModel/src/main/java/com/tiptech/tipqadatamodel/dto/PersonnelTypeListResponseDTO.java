// LINT_TAG EF5050794686A13AC2CCC8F99E4B4AABFEC99E6B0CB4ED7286C76F683071E81A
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
