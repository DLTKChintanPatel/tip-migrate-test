// LINT_TAG EECE995D279729EAA7817B1D8B026E08FC38C9B1BC5B68D610B9863E525FE7CC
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
public class RskTypeCaRelationResponseDTO extends BaseDTO{
    private List<caRelationDTO> caRelation;
    private List<CaType> caTypeList;

    public List<CaType> getCaTypeList() {
        return caTypeList;
    }

    public void setCaTypeList(List<CaType> caTypeList) {
        this.caTypeList = caTypeList;
    }

    public List<caRelationDTO> getCaRelation() {
        return caRelation;
    }

    public void setCaRelation(List<caRelationDTO> caRelation) {
        this.caRelation = caRelation;
    }
    
}
