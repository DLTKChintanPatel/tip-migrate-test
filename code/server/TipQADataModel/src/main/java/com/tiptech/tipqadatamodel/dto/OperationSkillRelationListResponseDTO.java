/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author aef
 */
public class OperationSkillRelationListResponseDTO extends BaseDTO {

    List<OperationSkillRelationDTO> opSkillRelationList;

    public List<OperationSkillRelationDTO> getOpSkillRelationList() {
        return opSkillRelationList;
    }

    public void setGOpSkillRelationList(List<OperationSkillRelationDTO> GOpSkillRelationList) {
        this.opSkillRelationList = GOpSkillRelationList;
    }

}
