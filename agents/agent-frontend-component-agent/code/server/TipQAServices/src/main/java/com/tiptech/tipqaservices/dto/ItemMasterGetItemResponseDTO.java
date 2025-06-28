package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

public class ItemMasterGetItemResponseDTO extends BaseDTO{
        private String traceBySerialStatus;

    public String getTraceBySerialStatus() {
        return traceBySerialStatus;
    }

    public void setTraceBySerialStatus(String traceBySerialStatus) {
        this.traceBySerialStatus = traceBySerialStatus;
    }
             
}
