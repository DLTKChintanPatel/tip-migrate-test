// LINT_TAG 8CBE4DCED8B66D92D4C4EBF76DA50D15900710846853224D519EB69C01E95A97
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
