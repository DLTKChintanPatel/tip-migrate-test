/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class WorkOrderSerialsAndStatusResponseDTO extends BaseDTO{
    private List<String> serialnum;
    private String traceBySerialStatus;

    public List<String> getSerialnum() {
        return serialnum;
    }

    public String getTraceBySerialStatus() {
        return traceBySerialStatus;
    }

    public void setSerialnum(List<String> serialnum) {
        this.serialnum = serialnum;
    }

    public void setTraceBySerialStatus(String traceBySerialStatus) {
        this.traceBySerialStatus = traceBySerialStatus;
    }
        
}
