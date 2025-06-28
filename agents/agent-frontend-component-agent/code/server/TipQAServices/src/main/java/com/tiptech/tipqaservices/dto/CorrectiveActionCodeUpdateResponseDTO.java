// LINT_TAG AD84048BBE5643B343B0F1772A1BDA54D20B8F00F421BD71485D0AAF20AA57A6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class CorrectiveActionCodeUpdateResponseDTO extends BaseDTO{
    private GCaCode correctiveRecord;

    public GCaCode getCorrectiveRecord() {
        return correctiveRecord;
    }

    public void setCorrectiveRecord(GCaCode correctiveRecord) {
        this.correctiveRecord = correctiveRecord;
    }
    
}
