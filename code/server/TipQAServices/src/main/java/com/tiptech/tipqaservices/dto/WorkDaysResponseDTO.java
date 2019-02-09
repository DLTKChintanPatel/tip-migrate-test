// LINT_TAG 9455C63D0261CB3A7556E8C16FE8905719119600EA6EAF56CC2F965AADFBD08F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkDays;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class WorkDaysResponseDTO extends BaseDTO {

    private List<GWorkDays> records;

    public WorkDaysResponseDTO() {
    }

    public List<GWorkDays> getRecords() {
        return records;
    }

    public void setRecords(List<GWorkDays> records) {
        this.records = records;
    }

}
