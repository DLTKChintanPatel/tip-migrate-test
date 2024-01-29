// LINT_TAG 6D64E3D7BC0A752486B98DA899285EA1C0AFAAB5773D731E22FF2F05207C8912
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class CommCodeLoginIdRelationUpdateResponseDTO extends BaseDTO{
    private CommCodeLoginIdRelationDTO relation;

    public CommCodeLoginIdRelationDTO getRelation() {
        return relation;
    }

    public void setRelation(CommCodeLoginIdRelationDTO relation) {
        this.relation = relation;
    }
}
