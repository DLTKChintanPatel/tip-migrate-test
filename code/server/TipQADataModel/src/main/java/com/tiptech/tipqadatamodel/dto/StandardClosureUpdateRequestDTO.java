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
}
