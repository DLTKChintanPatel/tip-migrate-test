/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.dto;

import java.util.List;

/**
 *
 * @author lgh
 */
public class NonconformanceLinkedCreateRequestDTO extends BaseNonconformanceDTO {
    private long parentSN;
    private String loginId;
    private List<TraceableElementDTO> traceableElements;
    private List<DefectDTO> defects;    

    public long getParentSN() {
        return parentSN;
    }

    public void setParentSN(long parentSN) {
        this.parentSN = parentSN;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public List<TraceableElementDTO> getTraceableElements() {
        return traceableElements;
    }

    public void setTraceableElements(List<TraceableElementDTO> traceableElements) {
        this.traceableElements = traceableElements;
    }

    public List<DefectDTO> getDefects() {
        return defects;
    }

    public void setDefects(List<DefectDTO> defects) {
        this.defects = defects;
    }
}
