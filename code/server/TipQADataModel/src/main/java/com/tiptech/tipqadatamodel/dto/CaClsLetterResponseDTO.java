// LINT_TAG 7C0733191B3A19528684D57EC251120E50E7BA3BFE341DB3C9552062FFE6575F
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
