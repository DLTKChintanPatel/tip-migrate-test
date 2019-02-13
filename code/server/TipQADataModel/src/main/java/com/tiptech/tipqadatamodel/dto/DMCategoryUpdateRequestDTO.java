// LINT_TAG E8456B01E4815D32363B76702C8F4605C3246532090A3588F46438D4ADB6AFE1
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
