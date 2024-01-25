// LINT_TAG 130ED0D0516751ADAC1E1B004631DFF9C9A63B32FD310BB948B4A0C5AA950830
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
public class CommCodeClauseCodeRelationListResponseDTO extends BaseDTO{
    private List<CommCodeClauseCodeRelationDTO> relationList;

    public List<CommCodeClauseCodeRelationDTO> getRelationList() {
        return relationList;
    }

    public void setRelationList(List<CommCodeClauseCodeRelationDTO> relationList) {
        this.relationList = relationList;
    }
}
