// LINT_TAG AC9D9F70AE80E5E9FB9A791AFFF7195FB29515D5CD9A2C5B73422AEF104B6203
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
public class SaveLocationCodeResponseDTO extends BaseDTO{
     private GLocationCodes locCode;

    public GLocationCodes getLocCode() {
        return locCode;
    }

    public void setLocCode(GLocationCodes locCode) {
        this.locCode = locCode;
    }
}
