// LINT_TAG F9FD171813D661D1CDAB8EF78791A6E3BC5A1A04C777B6FC48F422C41ECAB9DA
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
public class LocCodeBinLocCodeRelationUpdateResponseDTO extends BaseDTO{
    private LocCodeBinLocCodeRelationDTO relation;

    public LocCodeBinLocCodeRelationDTO getRelation() {
        return relation;
    }

    public void setRelation(LocCodeBinLocCodeRelationDTO relation) {
        this.relation = relation;
    }
}
