// LINT_TAG 78B3FA2AF4ADB0A956D943A2443BB5A7F5416AC4A67FD0200280503DD46804FE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmCriteria;

/**
 *
 * @author rs
 */
public class AuditSpecificCriteriaUpdateRequestDTO extends BaseRequestDTO{
    private AmCriteria amCriteria;
    private String histReactivate;
    private boolean isDeleting;
    private String memoText;
    private boolean memoTextEdited;

    public AmCriteria getAmCriteria() {
        return amCriteria;
    }

    public void setAmCriteria(AmCriteria amCriteria) {
        this.amCriteria = amCriteria;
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
