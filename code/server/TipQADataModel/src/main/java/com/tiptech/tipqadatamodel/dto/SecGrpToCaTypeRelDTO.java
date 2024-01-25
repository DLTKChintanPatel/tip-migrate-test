// LINT_TAG C38B54608CE2D3C523FC80589497E01AE9C765D722EA48C01142942B20C42059
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToCaType;

/**
 *
 * @author rs
 */
public class SecGrpToCaTypeRelDTO extends GSecToCaType{
    
    private String caTypeDesc;

    public String getCaTypeDesc() {
        return caTypeDesc;
    }

    public void setCaTypeDesc(String caTypeDesc) {
        this.caTypeDesc = caTypeDesc;
    }
}
