// LINT_TAG 43046B360D5330F2DDFE636CC591A445B132DA2868566AEEFF27DC3A64D603B3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GStandardText;

/**
 *
 * @author rs
 */
public class StandardTextUpdateResponseDTO extends BaseDTO{
    private GStandardText standardText;

    public GStandardText getStandardText() {
        return standardText;
    }

    public void setStandardText(GStandardText standardText) {
        this.standardText = standardText;
    }
}
