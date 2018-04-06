/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GOperationToSkill;

/**
 *
 * @author aef
 */
public class OperationSkillRelationDTO {
    private GOperationToSkill gOperationToSkill;
    private String operationDescription;

    public GOperationToSkill getgOperationToSkill() {
        return gOperationToSkill;
    }

    public void setgOperationToSkill(GOperationToSkill gOperationToSkill) {
        this.gOperationToSkill = gOperationToSkill;
    }

    public String getOperationDescription() {
        return operationDescription;
    }

    public void setOperationDescription(String operationDescription) {
        this.operationDescription = operationDescription;
    }
        
}
