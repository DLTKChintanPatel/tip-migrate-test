// LINT_TAG E8281D391FEA50D4D7055CA78816D732174F0E8A2107EAB356EECEC810782F89
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangeDisposition;

public class ChangeDispositionUpdateRequestDTO extends BaseRequestDTO{
    private CmChangeDisposition changeDispositionRecord;
    private boolean isNew;
    private boolean isReactivating;
    
    public CmChangeDisposition getChangeDispositionRecord() {
        return changeDispositionRecord;
    }

    public void setChangeDispositionRecord(CmChangeDisposition changeDispositionRecord) {
        this.changeDispositionRecord = changeDispositionRecord;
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
