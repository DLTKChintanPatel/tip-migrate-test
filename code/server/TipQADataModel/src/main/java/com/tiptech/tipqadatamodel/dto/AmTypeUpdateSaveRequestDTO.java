// LINT_TAG F10802C251363F069538902CB5B9EFB1A1CA160134B9B26810DAEE8CA9EEB9D0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmType;

/**
 *
 * @author rs
 */
public class AmTypeUpdateSaveRequestDTO extends BaseRequestDTO{
    private AmType amType;
    private String histReactivate;
    private boolean isDeleting;
    private String memoText;
    private boolean memoTextEdited;

    public AmType getAmType() {
        return amType;
    }

    public void setAmType(AmType amType) {
        this.amType = amType;
    }

    public String getHistReactivate() {
        return histReactivate;
    }

    public void setHistReactivate(String histReactivate) {
        this.histReactivate = histReactivate;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }

    public boolean isMemoTextEdited() {
        return memoTextEdited;
    }

    public void setMemoTextEdited(boolean memoTextEdited) {
        this.memoTextEdited = memoTextEdited;
    }
}
