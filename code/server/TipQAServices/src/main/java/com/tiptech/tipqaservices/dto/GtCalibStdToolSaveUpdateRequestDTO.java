// LINT_TAG 1C0E813DFE9344EFE8A013542B3BB0C8458057EF61358CAD0D1E9998617757EA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtCalStdUsed;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GtCalibStdToolSaveUpdateRequestDTO extends BaseRequestDTO{
    private List<GtCalStdUsed> stdToolUsedList;
    private String toolNum;
    private long gtsn;
    private String inspType;
    
    public List<GtCalStdUsed> getStdToolUsedList() {
        return stdToolUsedList;
    }

    public void setStdToolUsedList(List<GtCalStdUsed> stdToolUsedList) {
        this.stdToolUsedList = stdToolUsedList;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public long getGtsn() {
        return gtsn;
    }

    public void setGtsn(long gtsn) {
        this.gtsn = gtsn;
    }

    public String getInspType() {
        return inspType;
    }

    public void setInspType(String inspType) {
        this.inspType = inspType;
    }

    
    
}
