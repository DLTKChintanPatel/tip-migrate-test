// LINT_TAG 202328C2703850B0FD281ADF6BA8DB39D3F179CBF9A0EB8DA6F53852226476D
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
