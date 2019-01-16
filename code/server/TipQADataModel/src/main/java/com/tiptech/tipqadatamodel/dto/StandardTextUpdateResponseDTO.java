// LINT_TAG 2C3CB378DC5AF2E618DE7D4D1172AEC4DF61EC56E64CF852AEB2534F7A8AABD3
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
