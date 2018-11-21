// LINT_TAG 49FC72AA821F4050325EF7C10ED7E1B6AA75D62077ACEDC899D94FD52E3885A1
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
