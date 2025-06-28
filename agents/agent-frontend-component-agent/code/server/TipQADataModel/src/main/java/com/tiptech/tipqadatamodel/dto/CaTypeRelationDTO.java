// LINT_TAG 56615C9714461BDFABB4734DA5C3101FE584D3ACE8FD57E08BAA20D5A1456D8C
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
