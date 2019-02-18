// LINT_TAG 460D2359769D74745E3B2A917181353CA9F79FF4430415709EFB696314F825DD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class GtTypeRespDTO extends BaseDTO{
    
    private GtType gtType;

    public GtType getGtType() {
        return gtType;
    }

    public void setGtType(GtType gtType) {
        this.gtType = gtType;
    }
    
}
