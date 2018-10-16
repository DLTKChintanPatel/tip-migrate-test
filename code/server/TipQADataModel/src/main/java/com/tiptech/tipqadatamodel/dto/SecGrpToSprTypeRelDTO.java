// LINT_TAG 2B70575A6C0E8A54E74DCABAEF3A4EE5F89313AFCF8B818D45FA4AD558B7F78D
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
