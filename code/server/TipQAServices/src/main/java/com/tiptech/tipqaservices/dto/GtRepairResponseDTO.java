/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtRepair;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class GtRepairResponseDTO extends BaseDTO{
    private GtRepair gtrepair;
    List<GtRepair> gtRepairList;

    public GtRepair getGtrepair() {
        return gtrepair;
    }

    public void setGtrepair(GtRepair gtrepair) {
        this.gtrepair = gtrepair;
    }

    public List<GtRepair> getGtRepairList() {
        return gtRepairList;
    }

    public void setGtRepairList(List<GtRepair> gtRepairList) {
        this.gtRepairList = gtRepairList;
    }

    
    
    
    
}
