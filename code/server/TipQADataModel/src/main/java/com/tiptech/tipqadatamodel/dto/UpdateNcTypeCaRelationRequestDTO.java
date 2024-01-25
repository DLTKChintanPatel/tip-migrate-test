// LINT_TAG E23D63059CA39E77783FDCBF7A227F55B8EC56C3470929BEF8B4EB66433083BE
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
public class UpdateNcTypeCaRelationRequestDTO extends BaseRequestDTO{
    private List<CaType> caTypeRelation;
    private String ncType;

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public List<CaType> getCaTypeRelation() {
        return caTypeRelation;
    }

    public void setCaTypeRelation(List<CaType> caTypeRelation) {
        this.caTypeRelation = caTypeRelation;
    }


}
