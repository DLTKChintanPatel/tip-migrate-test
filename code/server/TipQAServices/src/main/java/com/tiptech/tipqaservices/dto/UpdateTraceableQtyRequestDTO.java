/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class UpdateTraceableQtyRequestDTO extends NcBaseDTO{
    private List<TraceableElementDTO> traceGridDataToSave;
    private String screenName;
    private String ncLetter;

    public List<TraceableElementDTO> getTraceGridDataToSave() {
        return traceGridDataToSave;
    }

    public void setTraceGridDataToSave(List<TraceableElementDTO> traceGridDataToSave) {
        this.traceGridDataToSave = traceGridDataToSave;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }
    
    
}
