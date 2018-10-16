// LINT_TAG CAF4472E6EFDCEAF9BDF44D6274036F480B30BD8DCE66B1D5A02A91C8725907B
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
