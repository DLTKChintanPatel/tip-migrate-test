/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GOperationToSnDefect;

/**
 *
 * @author aef
 */
public class OperationDefectRelationDTO {
    private GOperationToSnDefect gOperationDefect;
    private String operationDescription;

    public GOperationToSnDefect getgOperationDefect() {
        return gOperationDefect;
    }

    public void setgOperationDefect(GOperationToSnDefect gOperationDefect) {
        this.gOperationDefect = gOperationDefect;
    }

    public String getOperationDescription() {
        return operationDescription;
    }

    public void setOperationDescription(String operationDescription) {
        this.operationDescription = operationDescription;
    }
        
}
