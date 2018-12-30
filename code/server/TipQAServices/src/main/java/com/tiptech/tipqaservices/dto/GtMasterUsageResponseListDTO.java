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
public class GtMasterUsageResponseListDTO extends BaseDTO {
    private List<GtMasterUsageResponseDTO> gtMasterUsageList;

    public List<GtMasterUsageResponseDTO> getGtMasterUsageList() {
        return gtMasterUsageList;
    }

    public void setGtMasterUsageList(List<GtMasterUsageResponseDTO> gtMasterUsageList) {
        this.gtMasterUsageList = gtMasterUsageList;
    }

   
    
    
}
