// LINT_TAG 555B9453C9029F49621D11643BD168C7CE52CF041E950765BBDC148B83FD999A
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
public class GtFedSupplyClassResponseListDTO extends BaseDTO{
    
    List<GtFedSupplyClassResponseDTO>  gtFedSupplyClassList;

    public List<GtFedSupplyClassResponseDTO> getGtFedSupplyClassList() {
        return gtFedSupplyClassList;
    }

    public void setGtFedSupplyClassList(List<GtFedSupplyClassResponseDTO> gtFedSupplyClassList) {
        this.gtFedSupplyClassList = gtFedSupplyClassList;
    }
    
    
    
}
