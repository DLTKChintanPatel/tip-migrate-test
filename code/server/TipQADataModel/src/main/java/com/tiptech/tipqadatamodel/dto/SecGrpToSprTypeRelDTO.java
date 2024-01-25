// LINT_TAG 771300B8E62C2BB22BBD4680A99983E27BBCC6705141398C8E1804187AC3D904
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToSprType;

/**
 *
 * @author rs
 */
public class SecGrpToSprTypeRelDTO extends GSecToSprType{
    
    private String sprTypeDesc;

    public String getSprTypeDesc() {
        return sprTypeDesc;
    }

    public void setSprTypeDesc(String sprTypeDesc) {
        this.sprTypeDesc = sprTypeDesc;
    }
}
