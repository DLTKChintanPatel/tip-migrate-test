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
public class AssetUsageIpCrtieriaResponseListDTO extends BaseDTO {
 
    private List<AssetUsageIpCriteriaResponseDTO> ipCriterion;

    public List<AssetUsageIpCriteriaResponseDTO> getIpCriterion() {
        return ipCriterion;
    }

    public void setIpCriterion(List<AssetUsageIpCriteriaResponseDTO> ipCriterion) {
        this.ipCriterion = ipCriterion;
    }
    
}
