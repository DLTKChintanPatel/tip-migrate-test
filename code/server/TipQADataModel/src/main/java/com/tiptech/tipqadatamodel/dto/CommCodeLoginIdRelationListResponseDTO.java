// LINT_TAG 460A0C51560A09B0864C060DBB7BC8E180E530E6272C91A163BEDEB71D70D3A3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class CommCodeLoginIdRelationListResponseDTO extends BaseDTO{
    private List<CommCodeLoginIdRelationDTO> relationList;

    public List<CommCodeLoginIdRelationDTO> getRelationList() {
        return relationList;
    }

    public void setRelationList(List<CommCodeLoginIdRelationDTO> relationList) {
        this.relationList = relationList;
    }
}
