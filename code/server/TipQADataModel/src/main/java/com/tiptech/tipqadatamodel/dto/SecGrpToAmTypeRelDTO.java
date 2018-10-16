// LINT_TAG E41DD44A92DD7A7B1A6ABA167AF7339DFAD69716F357533A48DA7BB0D23888D5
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
