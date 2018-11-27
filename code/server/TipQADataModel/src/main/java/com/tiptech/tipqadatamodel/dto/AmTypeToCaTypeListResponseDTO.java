// LINT_TAG 165CD575A617939AE99C55D4F3FDB86896C4C571E32D0E23BD4198630FF25ED4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */
public class AmTypeToCaTypeListResponseDTO extends BaseDTO{
    private List<CaTypeRelationDTO> caTypeList = new ArrayList<>();

    public List<CaTypeRelationDTO> getCaTypeList() {
        return caTypeList;
    }

    public void setCaTypeList(List<CaTypeRelationDTO> caTypeList) {
        this.caTypeList = caTypeList;
    }
    
    public void addCaTypeList(CaTypeRelationDTO caTypeList) {
        this.caTypeList.add(caTypeList);
    }
}
