// LINT_TAG 18DC43924940FF496CAD747D78115F9CF4BC2ED28C541BAE96171463674C004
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
    private String assetNumber;
    //init object
    private GtProcessInitDTO processInit;
    
    //put in ident object
    
    //toolcriterias
    private List<gtToolCriteriaSaveDTO> toolCriteria;

    public GtProcessInitDTO getProcessInit() {
        return processInit;
    }

    public String getAssetNumber() {
        return assetNumber;
    }

    public void setAssetNumber(String assetNumber) {
        this.assetNumber = assetNumber;
    }

    public void setProcessInit(GtProcessInitDTO processInit) {
        this.processInit = processInit;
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
