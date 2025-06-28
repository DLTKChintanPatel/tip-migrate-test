// LINT_TAG F822F92DDFCD1DE1A5C9F8C3B5DE6DFCF9C0995BD3B80EB60BCCD593FA293076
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
