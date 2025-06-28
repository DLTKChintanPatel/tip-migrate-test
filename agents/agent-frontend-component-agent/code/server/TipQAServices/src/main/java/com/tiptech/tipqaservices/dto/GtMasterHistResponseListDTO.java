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
public class GtMasterHistResponseListDTO extends BaseDTO {

    private List<GtMasterHistResponseDTO> gtMasterHistList;
    
    

    /**
     * @return the gtMasterHistList
     */
    public List<GtMasterHistResponseDTO> getGtMasterHistList() {
        return gtMasterHistList;
    }

    /**
     * @param gtMasterHistList the gtMasterHistList to set
     */
    public void setGtMasterHistList(List<GtMasterHistResponseDTO> gtMasterHistList) {
        this.gtMasterHistList = gtMasterHistList;
    }
    
    

}
