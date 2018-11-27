// LINT_TAG BF559DDA1A6CBEF67F57B60F10832EA7850DFD12209745B43880678D058BAAD5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmType;

/**
 *
 * @author rs
 */
public class AmTypeUpdateSaveResponseDTO extends BaseDTO{
    private AmType amType;

    public AmType getAmType() {
        return amType;
    }

    public void setAmType(AmType amType) {
        this.amType = amType;
    }
}
