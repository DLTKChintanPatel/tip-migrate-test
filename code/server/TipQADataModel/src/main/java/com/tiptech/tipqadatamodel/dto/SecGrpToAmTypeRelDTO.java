// LINT_TAG 995ECB483C01D48262526FA50D2AF3DFF46F03E2B53E07D664803EC319C3A01D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToAmType;

/**
 *
 * @author rs
 */
public class SecGrpToAmTypeRelDTO extends GSecToAmType{
    
    private String amTypeDesc;

    public String getAmTypeDesc() {
        return amTypeDesc;
    }

    public void setAmTypeDesc(String amTypeDesc) {
        this.amTypeDesc = amTypeDesc;
    }
}
