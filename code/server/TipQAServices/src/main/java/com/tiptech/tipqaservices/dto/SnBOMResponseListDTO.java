// LINT_TAG D1E5862FB1673D34D3EB20C1E001B75DB34148DEA61AF4302C245C8595158FDC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SnBOMResponseListDTO extends BaseDTO{
    private SnBOMResponse snUpperBomRecord;
    private List<SnBOMResponse> snLowerBomList;

    public SnBOMResponse getSnUpperBomRecord() {
        return snUpperBomRecord;
    }

    public void setSnUpperBomRecord(SnBOMResponse snUpperBomRecord) {
        this.snUpperBomRecord = snUpperBomRecord;
    }

    public List<SnBOMResponse> getSnLowerBomList() {
        return snLowerBomList;
    }

    public void setSnLowerBomList(List<SnBOMResponse> snLowerBomList) {
        this.snLowerBomList = snLowerBomList;
    }
    
    
}
