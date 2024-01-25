/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Dhaivat
 */
public class IpRecordsByDpmSnRequestDTO extends BaseRequestDTO{
    private long dpmSn;

    public long getDpmSn() {
        return dpmSn;
    }

    public void setDpmSn(long dpmSn) {
        this.dpmSn = dpmSn;
    }
    
}
