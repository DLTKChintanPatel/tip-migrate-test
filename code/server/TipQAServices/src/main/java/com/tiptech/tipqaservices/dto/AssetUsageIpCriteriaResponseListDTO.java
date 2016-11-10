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
 * @author mob
 */
public class AssetUsageIpCriteriaResponseListDTO extends BaseDTO {
 
    private List<AssetUsageIpCriteriaResponseDTO> ipCriteria;

    public List<AssetUsageIpCriteriaResponseDTO> getIpCriteria() {
        return ipCriteria;
    }

    public void setIpCriteria(List<AssetUsageIpCriteriaResponseDTO> ipCriteria) {
        this.ipCriteria = ipCriteria;
    }
    
}
