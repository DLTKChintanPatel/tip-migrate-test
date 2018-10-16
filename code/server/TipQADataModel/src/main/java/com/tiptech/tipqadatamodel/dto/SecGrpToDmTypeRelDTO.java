// LINT_TAG 91CF5CB91FC48A8BA72A0202A923058DF5241C5B9DC972707451D8A6A0A44CC9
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
