// LINT_TAG 605D16F3DBEB2D938C68AF618C9CE098BB8257322B1DE7EFF1DE7F3019903E9D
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
    private boolean includeBatchData;
    private boolean includeInstructions;
    private boolean includeTimeCharges;
    private List<Long> lowerLevelCustomElementIds;
    private List<Long> upperLevelCustomElementIds;
    private boolean includeWoTravelerReport;
    private boolean printRelatedAttachments;
    private boolean printRelatedAttachmentsAndLinkedDm;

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

    public boolean isIncludeBatchData() {
        return includeBatchData;
    }

    public void setIncludeBatchData(boolean includeBatchData) {
        this.includeBatchData = includeBatchData;
    }

    public boolean isIncludeInstructions() {
        return includeInstructions;
    }

    public void setIncludeInstructions(boolean includeInstructions) {
        this.includeInstructions = includeInstructions;
    }

    public boolean isIncludeTimeCharges() {
        return includeTimeCharges;
    }

    public void setIncludeTimeCharges(boolean includeTimeCharges) {
        this.includeTimeCharges = includeTimeCharges;
    }

    public List<Long> getLowerLevelCustomElementIds() {
        return lowerLevelCustomElementIds;
    }

    public void setLowerLevelCustomElementIds(List<Long> lowerLevelCustomElementIds) {
        this.lowerLevelCustomElementIds = lowerLevelCustomElementIds;
    }

    public List<Long> getUpperLevelCustomElementIds() {
        return upperLevelCustomElementIds;
    }

    public void setUpperLevelCustomElementIds(List<Long> upperLevelCustomElementIds) {
        this.upperLevelCustomElementIds = upperLevelCustomElementIds;
    }

    public boolean isIncludeWoTravelerReport() {
        return includeWoTravelerReport;
    }

    public void setIncludeWoTravelerReport(boolean includeWoTravelerReport) {
        this.includeWoTravelerReport = includeWoTravelerReport;
    }

    public boolean isPrintRelatedAttachments() {
        return printRelatedAttachments;
    }

    public void setPrintRelatedAttachments(boolean printRelatedAttachments) {
        this.printRelatedAttachments = printRelatedAttachments;
    }

    public boolean isPrintRelatedAttachmentsAndLinkedDm() {
        return printRelatedAttachmentsAndLinkedDm;
    }

    public void setPrintRelatedAttachmentsAndLinkedDm(boolean printRelatedAttachmentsAndLinkedDm) {
        this.printRelatedAttachmentsAndLinkedDm = printRelatedAttachmentsAndLinkedDm;
    }
}
