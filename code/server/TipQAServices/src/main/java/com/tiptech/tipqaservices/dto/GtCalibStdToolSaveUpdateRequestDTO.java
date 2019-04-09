// LINT_TAG 113DD318A9B7D37743A7531330BA2EE2C7CB185FD04876446AC2AF4CC482EB8D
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
    
    
}
