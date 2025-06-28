// LINT_TAG E09A459F64C162BE7273BBFF8137174A55CCE8283E4C61D7F628F7014E29B0B2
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
