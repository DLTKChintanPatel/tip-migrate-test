// LINT_TAG 609FECCF5C886533524A380EA8CCCE66791498E867E9861ED77664852A76B5E8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


/**
 *
 * @author SriHarsha
 */
public class GtToolClassResponseListDTO extends BaseDTO {
    List<GtToolClassResponseDTO> gtToolClassList;

    public List<GtToolClassResponseDTO> getGtToolClassList() {
        return gtToolClassList;
    }

    public void setGtToolClassList(List<GtToolClassResponseDTO> gtToolClassList) {
        this.gtToolClassList = gtToolClassList;
    }
    
    
}
