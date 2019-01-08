// LINT_TAG 440BDA24D04A540E88F2AC97715834944779D9D7FC717E1CFDA2C51486C302E5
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
public class StandardTextListRequestDTO extends BaseRequestDTO{
    private GStandardText standardText;

    public GStandardText getStandardText() {
        return standardText;
    }

    public void setStandardText(GStandardText standardText) {
        this.standardText = standardText;
    }
}
