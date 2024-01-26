/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class TraceElementStatusQueryResponseDTO extends BaseDTO{
    private List<TraceElementQueryResponseObj> traceElementStatusList;

    public List<TraceElementQueryResponseObj> getTraceElementStatusList() {
        return traceElementStatusList;
    }

    public void setTraceElementStatusList(List<TraceElementQueryResponseObj> traceElementStatusList) {
        this.traceElementStatusList = traceElementStatusList;
    }
    
    
}
