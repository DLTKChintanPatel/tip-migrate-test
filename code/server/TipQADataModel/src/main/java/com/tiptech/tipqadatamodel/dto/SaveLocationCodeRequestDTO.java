// LINT_TAG B9F2FDB4D82D09672FF2F0D816B458292B54AD582081CFD002A3E0854A451F64
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLocationCodes;

/**
 *
 * @author rs
 */
public class SaveLocationCodeRequestDTO extends BaseRequestDTO{
    private GLocationCodes locCode;
    private boolean isNew;

    public GLocationCodes getLocCode() {
        return locCode;
    }

    public void setLocCode(GLocationCodes locCode) {
        this.locCode = locCode;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
