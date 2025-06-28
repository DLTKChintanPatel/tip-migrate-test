// LINT_TAG 89F924BE71BF07219432C48B55FF879137AC4E039050E6A3C934DF871AD779AD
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
public class PartGroupClauseCodeRelationListResponseDTO extends BaseDTO{
    private List<PartGroupClauseCodeRelationDTO> relationList;

    public List<PartGroupClauseCodeRelationDTO> getRelationList() {
        return relationList;
    }

    public void setRelationList(List<PartGroupClauseCodeRelationDTO> relationList) {
        this.relationList = relationList;
    }
}
