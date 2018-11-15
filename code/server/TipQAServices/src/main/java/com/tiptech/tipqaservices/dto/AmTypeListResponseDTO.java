// LINT_TAG DF0AB03B5AC586EAB4EDB4DCAC96D94049ECE6A4D2A3084E1EBCDDF16E0C4FBE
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
    
}
