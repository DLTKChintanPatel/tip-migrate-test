/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Dhaivat
 */
public class GtProcCalibPmResultsRequestDTO extends BaseRequestDTO{
    private long gtsn;
    private String toolNum;

    public long getGtsn() {
        return gtsn;
    }

    public void setGtsn(long gtsn) {
        this.gtsn = gtsn;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }
    
    
}
