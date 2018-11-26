// LINT_TAG 1DBD57ED194678125F05A807C542E3BFA006B0569F1511D166BF26F9FF010FF1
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
