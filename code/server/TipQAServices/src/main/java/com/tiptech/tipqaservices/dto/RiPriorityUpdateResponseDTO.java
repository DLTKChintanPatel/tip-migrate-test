// LINT_TAG 1B6B2AE80CFD367F855CDD9A2ED4FC1627175E9186FDF11728DD0601BFD590D7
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
