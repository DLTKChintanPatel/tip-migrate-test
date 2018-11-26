// LINT_TAG 133E5013503BCC6AAA872D0703473E54C0C268DAAF743CEAA42739D6A71A0858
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
