// LINT_TAG 31EF9D80CBE2E5FE015D20943DF331B60258823E89DF655F3F033C17648BE5E5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class UpdateTraceSplitRequestDTO extends NcBaseDTO{
    private TraceableElementDTO newTraceRow;
    private TraceableElementDTO existingTraceRow;
    private String ncLetter;

    public TraceableElementDTO getNewTraceRow() {
        return newTraceRow;
    }

    public void setNewTraceRow(TraceableElementDTO newTraceRow) {
        this.newTraceRow = newTraceRow;
    }

    public TraceableElementDTO getExistingTraceRow() {
        return existingTraceRow;
    }

    public void setExistingTraceRow(TraceableElementDTO existingTraceRow) {
        this.existingTraceRow = existingTraceRow;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }
    
    
    
    
}
