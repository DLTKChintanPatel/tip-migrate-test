// LINT_TAG 293CD6BBEFCBE3CA9C47276F925E3C05353B44DCA441E426FD5FC3DFE0A1781D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author rs
 */
public class ClauseCodeUpdateRequestDTO extends BaseRequestDTO {
    private GClauseCode clauseCode;
    private boolean isNew;
    private boolean textUpdated;
    private String memoText;

    public GClauseCode getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(GClauseCode clauseCode) {
        this.clauseCode = clauseCode;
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
