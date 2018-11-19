// LINT_TAG D2FDE743EE4C422B6438938D087544FB231A91559E71DC855296C7255569B6F6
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
