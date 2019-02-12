// LINT_TAG 7ADF45BCAF3B76B778A5DFA71D8FF645C6D62501E727FA2FBCC565EBF21B849B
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
