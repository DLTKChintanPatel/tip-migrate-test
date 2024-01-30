// LINT_TAG 2AF0EE96CDEF1DBC65611785930A4266C821DBAF5D82D5A1D07DAA03A855B839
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
