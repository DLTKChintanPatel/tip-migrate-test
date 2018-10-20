// LINT_TAG 58AEC1B0DD392359CD967D238BE46EDDABAC473E4759FD1F1433C31AA8A23ECC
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
public class PartGroupClauseCodeRelationUpdateResponseDTO extends BaseDTO{
    private PartGroupClauseCodeRelationDTO relation;

    public PartGroupClauseCodeRelationDTO getRelation() {
        return relation;
    }

    public void setRelation(PartGroupClauseCodeRelationDTO relation) {
        this.relation = relation;
    }
}
