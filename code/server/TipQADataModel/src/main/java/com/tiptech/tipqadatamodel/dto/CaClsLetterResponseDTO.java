// LINT_TAG 701E969E06BF46D7C96F53D932D1D67B5EE8D8472EBDFF194C063CF729B2BC52
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CalineCls;

/**
 *
 * @author rs
 */
public class CaClsLetterResponseDTO extends BaseDTO{
    private CalineCls calineCls;

    public CaClsLetterResponseDTO() {
    }

    public CalineCls getCalineCls() {
        return calineCls;
    }

    public void setCalineCls(CalineCls calineCls) {
        this.calineCls = calineCls;
    }
}
