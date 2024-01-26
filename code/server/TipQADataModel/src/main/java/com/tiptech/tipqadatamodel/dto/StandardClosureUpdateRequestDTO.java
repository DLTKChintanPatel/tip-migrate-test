// LINT_TAG F912F06EC673BD351CED778BFD8ABC34E9FC0B629D77A513D1DBAD3451170C4E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GStandardClosure;

/**
 *
 * @author rs
 */
public class StandardClosureUpdateRequestDTO extends BaseRequestDTO{
    private GStandardClosure closureRecord;
    private boolean isNew;
    private boolean textUpdated;
    private String memoText;
    private boolean isReactivating;

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }

    public boolean isTextUpdated() {
        return textUpdated;
    }

    public void setTextUpdated(boolean textUpdated) {
        this.textUpdated = textUpdated;
    }

    public GStandardClosure getClosureRecord() {
        return closureRecord;
    }

    public void setClosureRecord(GStandardClosure closureRecord) {
        this.closureRecord = closureRecord;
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
