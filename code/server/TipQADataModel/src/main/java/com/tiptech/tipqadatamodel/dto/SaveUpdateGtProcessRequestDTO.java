// LINT_TAG 34CA91F0CE74C088EC238F3E4C9A22B00DC17A4C34FA28A7CAAFDC169BDFC4EB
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
    
    private String toolNum;
    
    //toolcriterias
    private List<gtToolCriteriaSaveDTO> toolCriteria;

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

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
