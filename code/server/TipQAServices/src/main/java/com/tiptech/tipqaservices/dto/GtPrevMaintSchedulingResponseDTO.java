/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GtPrevMaintSchedulingResponseDTO extends BaseDTO{
    private List<GtPreventMaintenance> gtPreventMaintenanceList;

    public List<GtPreventMaintenance> getGtPreventMaintenanceList() {
        return gtPreventMaintenanceList;
    }

    public void setGtPreventMaintenanceList(List<GtPreventMaintenance> gtPreventMaintenanceList) {
        this.gtPreventMaintenanceList = gtPreventMaintenanceList;
    }
    
    
}
