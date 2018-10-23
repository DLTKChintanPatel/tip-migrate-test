// LINT_TAG 3D5978361457B71611B69BEC2233746BF1B47C8301E608B0AB2FFEA61F2FDA97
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
