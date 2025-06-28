// LINT_TAG B3CC353477F60DD3FB87781E452C49C809347A6439EA199ABBAB5DBD71998BEC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GStandardDisp;

/**
 *
 * @author rs
 */
public class StandardDispositionUpdateRequestDTO extends BaseRequestDTO{
    private GStandardDisp dispositionRecord;
    private boolean isNew;
    private boolean textUpdated;
    private String memoText;
    private boolean isReactivating;

    public GStandardDisp getDispositionRecord() {
        return dispositionRecord;
    }

    public void setDispositionRecord(GStandardDisp dispositionRecord) {
        this.dispositionRecord = dispositionRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isTextUpdated() {
        return textUpdated;
    }

    public void setTextUpdated(boolean textUpdated) {
        this.textUpdated = textUpdated;
    }

    public boolean isIsReactivating() { return isReactivating;}

    public void setIsReactivating(boolean reactivating) { isReactivating = reactivating;}

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }
}
