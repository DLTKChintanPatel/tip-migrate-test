// LINT_TAG 2DA9DA0AC835D9DB04FCB88F8248089BD35DC2AB8EE6397142037F7F1079C1DD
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
