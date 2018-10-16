// LINT_TAG DD50486E4CD409DBF0DB38DFC927144874621E20D27006A96A0E20BD44DC8085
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
