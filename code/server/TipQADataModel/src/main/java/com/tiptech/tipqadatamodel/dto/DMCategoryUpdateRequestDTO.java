// LINT_TAG A7B91F1196CDB97DB9D1DB377E525D18B93E7700E9C866CD9F0ED8C8CBF816B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmCategory;


public class DMCategoryUpdateRequestDTO extends BaseRequestDTO{
    private DmCategory dmCategory;
    private boolean isNew;

    public DmCategory getDmCategory() {
        return dmCategory;
    }

    public void setDmCategory(DmCategory dmCategory) {
        this.dmCategory = dmCategory;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
