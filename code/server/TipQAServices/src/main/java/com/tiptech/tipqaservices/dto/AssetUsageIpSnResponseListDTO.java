/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;
import java.util.Map;

/**
 *
 * @author mob
 */
public class AssetUsageIpSnResponseListDTO extends BaseDTO {
    
    private List<AssetUsageIpSnResponseDTO> usageIpSNs;
    private Map<Long, AssetUsageIpCriteriaResponseListDTO> criteria;

    public List<AssetUsageIpSnResponseDTO> getUsageIpSNs() {
        return usageIpSNs;
    }

    public void setUsageIpSNs(List<AssetUsageIpSnResponseDTO> usageIpSNs) {
        this.usageIpSNs = usageIpSNs;
    }

    public Map<Long, AssetUsageIpCriteriaResponseListDTO> getCriteria() {
        return criteria;
    }

    public void setCriteria(Map<Long, AssetUsageIpCriteriaResponseListDTO> criteria) {
        this.criteria = criteria;
    }
    
}
