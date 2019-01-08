// LINT_TAG 6DAD104852BD55914FFB0BEAAE93C096F5ADA7FC7B30926095FD0152A98B1A5E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GStandardText;

/**
 *
 * @author rs
 */
public class StandardTextUpdateRequestDTO extends BaseRequestDTO{
    private GStandardText standardText;
    private boolean isNew;
    private boolean textUpdated;
    private String memoText; 

    public GStandardText getStandardText() {
        return standardText;
    }

    public void setStandardText(GStandardText standardText) {
        this.standardText = standardText;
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

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }
}
