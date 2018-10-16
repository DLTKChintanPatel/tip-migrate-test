// LINT_TAG 55AC326EDBFAD2A62C12DC6338FC47087F6693A596223F4E321A5A4F1F1EB99D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToDisCdRel;


/**
 *
 * @author rs
 */
public class SecGrpToDispCdRelDTO extends GSecToDisCdRel {
    
    private String dispCdDesc;

    public String getDispCdDesc() {
        return dispCdDesc;
    }

    public void setDispCdDesc(String dispCdDesc) {
        this.dispCdDesc = dispCdDesc;
    }

}
