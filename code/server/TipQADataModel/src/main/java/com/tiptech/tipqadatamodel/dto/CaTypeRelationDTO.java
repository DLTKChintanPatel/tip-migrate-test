// LINT_TAG 1EA80D642392FD03FCBC7ED4E24995AF012454607DE168E85DA5F9269891699C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmTypeCaTypeRel;

/**
 *
 * @author rs
 */
public class CaTypeRelationDTO extends AmTypeCaTypeRel{
    private String description;

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
