// LINT_TAG 897A096D72DDBE3C78309B521C7F79C5FFEBBF5680F3827AE0074ED152E8D4B6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmCategory;

public class DmCategoryDeleteOrReactivateRequestDTO extends BaseRequestDTO{

    private long dmCategoryPk;
    private DmCategory dmCategory;
    private boolean isNew;
    private boolean isReactivating;

    public long getDmCategoryPk() {
        return dmCategoryPk;
    }

    public void setDmCategoryPk(long dmCategoryPk) {
        this.dmCategoryPk = dmCategoryPk;
    }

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

    public boolean isIsReactivating() { return isReactivating;}

    public void setIsReactivating(boolean reactivating) { isReactivating = reactivating;}
}
