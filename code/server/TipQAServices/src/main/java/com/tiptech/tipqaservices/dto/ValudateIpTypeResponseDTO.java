/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
/**
 *
 * @author Dhaivat
 */
public class ValudateIpTypeResponseDTO extends BaseDTO{
    private IpType ipTypeRecord;

    public IpType getIpTypeRecord() {
        return ipTypeRecord;
    }

    public void setIpTypeRecord(IpType ipTypeRecord) {
        this.ipTypeRecord = ipTypeRecord;
    }
    
    
}
