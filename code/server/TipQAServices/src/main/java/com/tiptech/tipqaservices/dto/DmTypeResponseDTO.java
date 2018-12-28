/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author CSD5597
 */
public class DmTypeResponseDTO extends BaseDTO{
    
    private DmType DmType;

    public DmType getDmType() {
        return DmType;
    }

    public void setDmType(DmType DmType) {
        this.DmType = DmType;
    }
    
}
