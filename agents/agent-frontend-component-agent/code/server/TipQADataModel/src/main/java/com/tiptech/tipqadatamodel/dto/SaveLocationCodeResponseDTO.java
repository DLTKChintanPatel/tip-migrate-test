// LINT_TAG 46E5E114AD6E5AED3739EC74907A0082D9DAB3A42C091E5E5C23AA23A5B95E5B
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
