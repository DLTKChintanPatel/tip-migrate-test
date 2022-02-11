// LINT_TAG 7A6F7F02F5E80F45995178A426B1D4C646FA0D7AA362CE49A1B2A6FFC26D60A4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDispCodes;

/**
 *
 * @author rs
 */
public class DispositionCodeUpdateRequestDTO extends BaseRequestDTO{
    private GDispCodes dispositionRecord;
    private boolean isNew;
    private boolean isReactivating;

    public GDispCodes getDispositionRecord() {
        return dispositionRecord;
    }

    public void setDispositionRecord(GDispCodes dispositionRecord) {
        this.dispositionRecord = dispositionRecord;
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
