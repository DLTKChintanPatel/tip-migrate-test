// LINT_TAG 93AF18F90EDA093341C3D0901AF7CA8B6A327A29236BFDE8C7A56BE73CA9F1F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RiPriorityWithNamesDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author tab
 */
public class RiPriorityUpdateResponseDTO extends BaseDTO {
    private RiPriorityWithNamesDTO riPriorityRecord;

    public RiPriorityWithNamesDTO getRiPriorityRecord() {
        return riPriorityRecord;
    }

    public void setRiPriorityRecord(RiPriorityWithNamesDTO riPriorityRecord) {
        this.riPriorityRecord = riPriorityRecord;
    }

    @Override
    public String toString() {
        return "RiPriorityUpdateResponseDTO{" + "riPriorityRecord=" + riPriorityRecord + '}';
    }
    
}
