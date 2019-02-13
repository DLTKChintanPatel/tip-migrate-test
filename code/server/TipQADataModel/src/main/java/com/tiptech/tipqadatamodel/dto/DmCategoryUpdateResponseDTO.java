// LINT_TAG 9715FE13CEE03C7B4189ACA214894F42D97C79AECBBBF43411E967204193AC1C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmCategory;

public class DmCategoryUpdateResponseDTO extends BaseDTO {

    private DmCategory dmCategory;

    public DmCategory getDmCategory() {
        return dmCategory;
    }

    public void setDmCategory(DmCategory dmCategory) {
        this.dmCategory = dmCategory;
    }
}
