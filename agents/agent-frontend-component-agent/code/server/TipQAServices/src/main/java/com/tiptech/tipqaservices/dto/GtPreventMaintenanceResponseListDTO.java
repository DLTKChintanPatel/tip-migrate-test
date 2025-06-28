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
public class GtPreventMaintenanceResponseListDTO extends BaseDTO{
    
    private List<GtPreventMaintenanceResponseDTO> gtPreventMaintenanceList;

    /**
     * @return the gtPreventMaintenanceList
     */
    public List<GtPreventMaintenanceResponseDTO> getGtPreventMaintenanceList() {
        return gtPreventMaintenanceList;
    }

    /**
     * @param gtPreventMaintenanceList the gtPreventMaintenanceList to set
     */
    public void setGtPreventMaintenanceList(List<GtPreventMaintenanceResponseDTO> gtPreventMaintenanceList) {
        this.gtPreventMaintenanceList = gtPreventMaintenanceList;
    }
    
    
}
