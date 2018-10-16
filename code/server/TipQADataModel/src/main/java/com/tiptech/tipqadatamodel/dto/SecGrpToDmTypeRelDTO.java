// LINT_TAG A5569373BBE78E3F239F87971C50349BBC8AA03C91C8312FDE88B3EC9D490A84
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToDmType;


/**
 *
 * @author rs
 */
public class SecGrpToDmTypeRelDTO extends GSecToDmType {
    
    private String dmTypeDesc;

    public String getDmTypeDesc() {
        return dmTypeDesc;
    }

    public void setDmTypeDesc(String dmTypeDesc) {
        this.dmTypeDesc = dmTypeDesc;
    }
}
