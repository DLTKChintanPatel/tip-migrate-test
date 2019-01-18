// LINT_TAG 4D6170555673152DBD01D65863BD9FCE4A83AE3EB854ECDBD90228783A45F369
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
public class GtMasterResponseListDTO extends BaseDTO{
    private List<GtMasterResponseDTO> gtMasterResponseList;
    
    public GtMasterResponseListDTO() {
    }

    /**
     * @return the gtMasterResponseList
     */
    public List<GtMasterResponseDTO> getGtMasterResponseList() {
        return gtMasterResponseList;
    }

    /**
     * @param gtMasterResponseList the gtMasterResponseList to set
     */
    public void setGtMasterResponseList(List<GtMasterResponseDTO> gtMasterResponseList) {
        this.gtMasterResponseList = gtMasterResponseList;
    }
    
    
}
