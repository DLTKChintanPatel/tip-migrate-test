// LINT_TAG 6445F82DB1EE0B022D4FE743E558368D5CA7331FA7F3C7886DCD54113B8A021B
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
