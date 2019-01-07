// LINT_TAG E4147C5FC6E9B70067745C6F19F6021C6A4588EFD5996B0AB9B4D36E6EAA304
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GClassCode;

/**
 *
 * @author rs
 */
public class ClassCodeUpdateResponseDTO extends BaseDTO{
    private GClassCode classCode;

    public GClassCode getClassCode() {
        return classCode;
    }

    public void setClassCode(GClassCode classCode) {
        this.classCode = classCode;
    }
}
