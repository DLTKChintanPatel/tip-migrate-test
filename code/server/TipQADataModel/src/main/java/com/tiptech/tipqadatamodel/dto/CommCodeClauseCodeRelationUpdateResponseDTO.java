// LINT_TAG 927AD70E888F6F09DD1380A39D598A41FDF8CFF2CFB48D9F3442DDB473236D8E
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
public class CommCodeClauseCodeRelationUpdateResponseDTO extends BaseDTO{
    private CommCodeClauseCodeRelationDTO relation;

    public CommCodeClauseCodeRelationDTO getRelation() {
        return relation;
    }

    public void setRelation(CommCodeClauseCodeRelationDTO relation) {
        this.relation = relation;
    }
}
