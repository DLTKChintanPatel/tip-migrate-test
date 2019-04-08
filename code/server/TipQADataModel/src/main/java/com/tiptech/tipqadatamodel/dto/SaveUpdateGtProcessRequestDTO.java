// LINT_TAG 213008443A9BFC0BF4DB5F8BE9160CD765C42EF8246590A35E9E228C4E4591C2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class SaveUpdateGtProcessRequestDTO extends BaseRequestDTO {
    //First edit on the process is initiation defaulted to false 
    private boolean isInit = false;
    // tools Type for calibration init (N = New Article && I = Inspection Calibration)
    private String toolsType;
    
    
    
    //put in ident object
    
    //toolcriterias
    private List<gtToolCriteriaSaveDTO> toolCriteria;

    public String getToolsType() {
        return toolsType;
    }

    public void setToolsType(String toolsType) {
        this.toolsType = toolsType;
    }

    public boolean isIsInit() {
        return isInit;
    }

    public void setIsInit(boolean isInit) {
        this.isInit = isInit;
    }

    public List<gtToolCriteriaSaveDTO> getToolCriteria() {
        return toolCriteria;
    }

    public void setToolCriteria(List<gtToolCriteriaSaveDTO> toolCriteria) {
        this.toolCriteria = toolCriteria;
    }
}
