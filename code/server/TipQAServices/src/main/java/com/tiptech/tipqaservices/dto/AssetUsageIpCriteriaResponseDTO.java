/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author mob
 */
public class AssetUsageIpCriteriaResponseDTO extends BaseDTO {
    
    private String critCode;

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }
    
}
