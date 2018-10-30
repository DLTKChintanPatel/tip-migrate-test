// LINT_TAG 77BA5412F0C5ADF15AD1D2E22224E1DF6B2E3EC92721F3422E8A124FBB89EAA1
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
