// LINT_TAG 64E55A8EF01BB6AF7B92AA8D732347164F71C2C96ACA63C9E53593B0863E0CC7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToChType;

/**
 *
 * @author rs
 */
public class SecGrpToChTypeRelDTO extends GSecToChType {
    
    private String chTypeDesc;

    public String getChTypeDesc() {
        return chTypeDesc;
    }

    public void setChTypeDesc(String chTypeDesc) {
        this.chTypeDesc = chTypeDesc;
    }
}
