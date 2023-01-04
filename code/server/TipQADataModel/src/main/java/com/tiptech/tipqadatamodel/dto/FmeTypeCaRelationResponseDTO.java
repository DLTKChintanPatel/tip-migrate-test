// LINT_TAG 68258F52A732AAE3BF0501DBDCF08DCFC3BC52EE443448858191D1A051C486C3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaType;

import java.util.List;

/**
 *
 * @author rs
 */
public class FmeTypeCaRelationResponseDTO extends BaseDTO{
    private List<CaRelationDTO> caRelation;
    private List<CaType> caTypeList;

    public List<CaType> getCaTypeList() {
        return caTypeList;
    }

    public void setCaTypeList(List<CaType> caTypeList) {
        this.caTypeList = caTypeList;
    }

    public List<CaRelationDTO> getCaRelation() {
        return caRelation;
    }

    public void setCaRelation(List<CaRelationDTO> caRelation) {
        this.caRelation = caRelation;
    }
    
}
