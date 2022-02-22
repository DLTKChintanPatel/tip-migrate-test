// LINT_TAG F6EC7823103E446FBFE9B84C86D5BA352FFEBABD170860F9C35984CE67228BDD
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
    private boolean isReactivating;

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

    public boolean isIsReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean reactivating) {
        isReactivating = reactivating;
    }

}
