// LINT_TAG 9DFEF1EF64BA7C6FDDBCE6A52B7CDCC766CC55DB59C252AA8785A64F63840343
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
public class GtFedSupplyCodeResponseListDTO extends BaseDTO{
    
    List<GtFedSupplyCodeResponseDTO> gtFedSupplyCodeList;

    public List<GtFedSupplyCodeResponseDTO> getGtFedSupplyCodeList() {
        return gtFedSupplyCodeList;
    }

    public void setGtFedSupplyCodeList(List<GtFedSupplyCodeResponseDTO> gtFedSupplyCodeList) {
        this.gtFedSupplyCodeList = gtFedSupplyCodeList;
    }
    
    
}
