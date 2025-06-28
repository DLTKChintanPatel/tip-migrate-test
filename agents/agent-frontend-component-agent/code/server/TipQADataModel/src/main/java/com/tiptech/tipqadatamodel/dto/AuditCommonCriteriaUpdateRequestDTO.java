// LINT_TAG EA2DADB1CA3C7EE977A0951DFC516DE686CAA8B01182DB6B9DCD48CEDADE6DEC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmCommCrit;

/**
 *
 * @author rs
 */
public class AuditCommonCriteriaUpdateRequestDTO extends BaseRequestDTO{
    private AmCommCrit auditCommonCriteria;
    private String histReactivate;
    private boolean isDeleting;
    private String memoText;
    private boolean memoTextEdited;

    public AmCommCrit getAuditCommonCriteria() {
        return auditCommonCriteria;
    }

    public void setAuditCommonCriteria(AmCommCrit auditCommonCriteria) {
        this.auditCommonCriteria = auditCommonCriteria;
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
