// LINT_TAG 228810A8732FB7DAE800B7B1537036F79F3827CE7A7C037E23E22710ECE5F3D4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmType;

/**
 *
 * @author Anand
 */
public class DMTypeResponseDTO extends BaseDTO{
    
    private DmType dmType;

    public DmType getDmType() {
        return dmType;
    }

    public void setDmType(DmType dmType) {
        this.dmType = dmType;
    }

    @Override
    public String toString() {
        return "DMTypeResponseDTO{" + "dmType=" + dmType + '}';
    }
    
    
}
