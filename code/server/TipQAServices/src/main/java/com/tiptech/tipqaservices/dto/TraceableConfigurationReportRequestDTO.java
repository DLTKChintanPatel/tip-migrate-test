// LINT_TAG 9083F34BBD419246090FAE2A220768723454AC2206139C32185A655871E9A835
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnUpperLevelDTO;
import com.tiptech.tipqadatamodel.dto.TraceableIndenturedTreeView;
import java.util.List;


public class TraceableConfigurationReportRequestDTO extends BaseRequestDTO{
    private List<TraceableIndenturedTreeView> traceableIndenturedTreeView;
    private SnUpperLevelDTO upperLevelRecord;
    private TraceableIndenturedTreeView selectedIndenturedRecord;
    private boolean generateCH;
    private boolean generateCA;
    private boolean generateIP;
    private boolean generateNC;
    private boolean generateRI;

    public boolean isGenerateCH() {
        return generateCH;
    }

    public void setGenerateCH(boolean generateCH) {
        this.generateCH = generateCH;
    }

    public boolean isGenerateCA() {
        return generateCA;
    }

    public void setGenerateCA(boolean generateCA) {
        this.generateCA = generateCA;
    }

    public boolean isGenerateIP() {
        return generateIP;
    }

    public void setGenerateIP(boolean generateIP) {
        this.generateIP = generateIP;
    }

    public boolean isGenerateNC() {
        return generateNC;
    }

    public void setGenerateNC(boolean generateNC) {
        this.generateNC = generateNC;
    }

    public boolean isGenerateRI() {
        return generateRI;
    }

    public void setGenerateRI(boolean generateRI) {
        this.generateRI = generateRI;
    }
    

    public TraceableIndenturedTreeView getSelectedIndenturedRecord() {
        return selectedIndenturedRecord;
    }

    public void setSelectedIndenturedRecord(TraceableIndenturedTreeView selectedIndenturedRecord) {
        this.selectedIndenturedRecord = selectedIndenturedRecord;
    }

    public SnUpperLevelDTO getUpperLevelRecord() {
        return upperLevelRecord;
    }

    public void setUpperLevelRecord(SnUpperLevelDTO upperLevelRecord) {
        this.upperLevelRecord = upperLevelRecord;
    }

    public List<TraceableIndenturedTreeView> getTraceableIndenturedTreeView() {
        return traceableIndenturedTreeView;
    }

    public void setTraceableIndenturedTreeView(List<TraceableIndenturedTreeView> traceableIndenturedTreeView) {
        this.traceableIndenturedTreeView = traceableIndenturedTreeView;
    }
    
    
}
