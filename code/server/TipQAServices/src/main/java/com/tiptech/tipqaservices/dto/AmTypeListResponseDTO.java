// LINT_TAG 2C344E55B0BAA40B982EA725B5D52CBF2395268E909A14A24F96DFF4D1137CA3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class AmTypeListResponseDTO extends BaseDTO{
    
    List<AmType> amTypes;

    public List<AmType> getAmTypes() {
        return amTypes;
    }

    public void setAmTypes(List<AmType> amTypes) {
        this.amTypes = amTypes;
    }

    @Override
    public String toString() {
        return "AmTypeListResponseDTO{" + "amTypes=" + amTypes + '}';
    }
    
    
}
