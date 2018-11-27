// LINT_TAG 8C0E166463B0D3A206FD8A6663CDA8500305A863BE3E674E65F413C2A6C33F4F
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
