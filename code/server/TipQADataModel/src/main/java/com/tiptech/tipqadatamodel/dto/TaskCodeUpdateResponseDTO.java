/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcTaskCode;

/**
 *
 * @author rs
 */
public class TaskCodeUpdateResponseDTO extends BaseDTO{
    private NcTaskCode taskRecord;

    public NcTaskCode getTaskRecord() {
        return taskRecord;
    }

    public void setTaskRecord(NcTaskCode taskRecord) {
        this.taskRecord = taskRecord;
    }
}
