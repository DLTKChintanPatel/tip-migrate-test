// LINT_TAG CF1D89EB0D539944CB077FA5FC043AA50CC0630304A2C47670B453D316C0A89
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
