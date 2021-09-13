// LINT_TAG F2E8D8518231F6FC8F5FF7CBED5E93B666F20A119846239780FE379B9209CFD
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
    private List<RskCaRelationDTO> caRelation;
    private List<CaType> caTypeList;

    public List<CaType> getCaTypeList() {
        return caTypeList;
    }

    public void setCaTypeList(List<CaType> caTypeList) {
        this.caTypeList = caTypeList;
    }

    public List<RskCaRelationDTO> getCaRelation() {
        return caRelation;
    }

    public void setCaRelation(List<RskCaRelationDTO> caRelation) {
        this.caRelation = caRelation;
    }
    
}
