// LINT_TAG C02B52D31A55F8C881FC3EB35B045801EEDC2EFEE3638827E7DBA3F469DBA931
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
