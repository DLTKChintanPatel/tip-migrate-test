// LINT_TAG B53AB5F414D992CF26E2D070C535B58BF39EA109B339C47211CAA1FFDB56F4D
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
