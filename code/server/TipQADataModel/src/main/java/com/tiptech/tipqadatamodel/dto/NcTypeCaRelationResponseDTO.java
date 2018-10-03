// LINT_TAG A778B0D3003D72760C014FC515AB6EE3C115D6AF1F93832D427E1792437AEB91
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
public class NcTypeCaRelationResponseDTO extends BaseDTO{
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
