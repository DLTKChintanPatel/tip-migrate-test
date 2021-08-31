// LINT_TAG 1277C4601CD887F386FA23034123C73F634D4B2B0511B936CB03CA28E6A5397D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangeClassification;

public class ChangeClassificationUpdateResponseDTO extends BaseDTO{
    private CmChangeClassification changeClassificationRecord;
    
    public CmChangeClassification getChangeClassificationRecord() {
        return changeClassificationRecord;
    }

    public void setChangeClassificationRecord(CmChangeClassification changeClassificationRecord) {
        this.changeClassificationRecord = changeClassificationRecord;
    }
}
