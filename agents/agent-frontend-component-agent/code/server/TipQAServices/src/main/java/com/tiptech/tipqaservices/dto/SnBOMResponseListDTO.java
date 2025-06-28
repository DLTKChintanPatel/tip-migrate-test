// LINT_TAG EFE2A0F2E2CC8D5F65ABF425CD447AF78C4DBBD6CEB391ABBC022B13C49C4D97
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
