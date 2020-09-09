// LINT_TAG A4D6BF90AAB152E5C214A9C4BBE22D714163F35E7D3FBC9D97C2E5A0DB6B000A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtRepair;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;
import java.util.Map;

/**
 *
 * @author SriHarsha
 */
public class GtRepairResponseDTO extends BaseDTO{
    private GtRepair gtrepair;
    List<GtRepair> gtRepairList;
    Map<String, String> failsList;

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

    public Map<String, String> getFailsList() {
        return failsList;
    }

    public void setFailsList(Map<String, String> failsList) {
        this.failsList = failsList;
    }
    
}
