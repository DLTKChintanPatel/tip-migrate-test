// LINT_TAG E8806F4EA038051B8588B13AA36D9EE9920ACCA3541236BE7DDDBC8E6D90D76C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSecToNcType;


public class SecGrpToNcTypeRelDTO extends GSecToNcType {
    
    private String ncTypeDesc;

    public String getNcTypeDesc() {
        return ncTypeDesc;
    }

    public void setNcTypeDesc(String ncTypeDesc) {
        this.ncTypeDesc = ncTypeDesc;
    }

}
