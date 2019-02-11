// LINT_TAG 5B83008BC64725BD3CDD8381184CA4882741AF900E5DD1D42819C1C15C02C405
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
