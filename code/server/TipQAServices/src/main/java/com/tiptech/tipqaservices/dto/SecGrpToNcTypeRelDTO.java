// LINT_TAG AD9827045405F36DF174A4DFA683CF38FDC7FA676408E302C2A0210B65265122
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
