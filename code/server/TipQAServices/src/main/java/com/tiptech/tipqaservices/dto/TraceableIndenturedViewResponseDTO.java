/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TraceableIndenturedTreeView;
import java.util.List;

/**
 *
 * @author rs
 */
public class TraceableIndenturedViewResponseDTO extends BaseDTO{
    private List<TraceableIndenturedTreeView> traceableIndenturedTreeView;

    public List<TraceableIndenturedTreeView> getTraceableIndenturedTreeView() {
        return traceableIndenturedTreeView;
    }

    public void setTraceableIndenturedTreeView(List<TraceableIndenturedTreeView> traceableIndenturedTreeView) {
        this.traceableIndenturedTreeView = traceableIndenturedTreeView;
    }
   
}
