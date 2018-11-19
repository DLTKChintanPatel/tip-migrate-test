// LINT_TAG A0F0CCABDFF04E789B7CC14E65E35A3252CE2E03971E6D61FA07446805058817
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
