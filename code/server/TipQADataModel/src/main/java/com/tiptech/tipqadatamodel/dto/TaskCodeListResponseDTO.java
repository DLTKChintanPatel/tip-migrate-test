// LINT_TAG 78FEF92FC9C402AED271140570B6C44D22716C23942EE736CE86EB13B551923A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcTaskCode;
import java.util.List;

/**
 *
 * @author rs
 */
public class TaskCodeListResponseDTO extends BaseDTO{
    private List<NcTaskCode> taskRecordList;

    public List<NcTaskCode> getTaskRecordList() {
        return taskRecordList;
    }

    public void setTaskRecordList(List<NcTaskCode> taskRecordList) {
        this.taskRecordList = taskRecordList;
    }
}
