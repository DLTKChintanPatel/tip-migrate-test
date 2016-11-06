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
public class AssetUsageIpSNResponseDTO extends BaseDTO {
    
    private int ipSN;

    public int getIpSN() {
        return ipSN;
    }

    public void setIpSN(int ipSN) {
        this.ipSN = ipSN;
    }
    
}
