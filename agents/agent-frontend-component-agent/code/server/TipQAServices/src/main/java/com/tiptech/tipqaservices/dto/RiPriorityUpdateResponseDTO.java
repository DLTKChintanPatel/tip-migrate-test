// LINT_TAG F83FF988779D14EC356AE463ADC1179E848301331F37DD17CE76E2E22C81DF26
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.RiPriorityWithNamesDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author tab
 */
public class RiPriorityUpdateResponseDTO extends BaseDTO {
    private RiPriorityWithNamesDTO riPriorityRecord;
    private List<RiRecord> priorityChangeList = new ArrayList<>();

    public RiPriorityWithNamesDTO getRiPriorityRecord() {
        return riPriorityRecord;
    }

    public void setRiPriorityRecord(RiPriorityWithNamesDTO riPriorityRecord) {
        this.riPriorityRecord = riPriorityRecord;
    }

    public List<RiRecord> getPriorityChangeList() {
        return priorityChangeList;
    }

    public void setPriorityChangeList(List<RiRecord> priorityChangeList) {
        this.priorityChangeList = priorityChangeList;
    }

    @Override
    public String toString() {
        return "RiPriorityUpdateResponseDTO{" + "riPriorityRecord=" + riPriorityRecord + '}';
    }
    
}
