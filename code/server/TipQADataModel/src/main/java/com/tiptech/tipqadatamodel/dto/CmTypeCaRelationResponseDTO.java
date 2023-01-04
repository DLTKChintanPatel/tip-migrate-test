// LINT_TAG 57ACBD044651BBE04BA5A8465A30CFE765C640AA5CF61C8E6C2290BB79B50A28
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
