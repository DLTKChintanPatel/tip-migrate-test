// LINT_TAG 4B67176A7A7F361B2C7E860F51D9B95E8BC7168360FED179FFDA306D9AF9813B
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
 * @author enosis
 */
public class CmTypeCaRelationResponseDTO extends BaseDTO{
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
