// LINT_TAG 78DBFB492DADE973F8C2EA0C3E745DAD27A486713CB01E89956BFBF7780B2B14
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
