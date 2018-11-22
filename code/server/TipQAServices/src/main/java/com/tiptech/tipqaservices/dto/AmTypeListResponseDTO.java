/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class AmTypeListResponseDTO extends BaseDTO{
    
    List<AmTypeDTO> amTypes;

    public List<AmTypeDTO> getAmTypes() {
        return amTypes;
    }

    public void setAmTypes(List<AmTypeDTO> amTypes) {
        this.amTypes = amTypes;
    }
    
}
