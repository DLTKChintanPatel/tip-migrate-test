// LINT_TAG 2653437508D3897F7311F88B39256716DD6B659C017DA6D4165F8FF91095DCBA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class DefectCodeUpdateResponseDTO extends BaseDTO{
    
    private GDefectCodes defectRecord;

    public GDefectCodes getDefectRecord() {
        return defectRecord;
    }

    public void setDefectRecord(GDefectCodes defectRecord) {
        this.defectRecord = defectRecord;
    }
}
