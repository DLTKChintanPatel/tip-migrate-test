/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmTypeHist;

/**
 *
 * @author Anand
 */
public class DMTypeResponseDTO extends BaseDTO{
    
    private DmTypeHist dmType;

    public DmTypeHist getDmType() {
        return dmType;
    }

    public void setDmType(DmTypeHist dmType) {
        this.dmType = dmType;
    }
    
    
}
