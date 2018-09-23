// LINT_TAG 7DC2E168793A36599EB63F8C80C52417F9C3DE981A3CD7EAEB9BA8E3446A3194
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrderType;

/**
 *
 * @author rs
 */
public class WorkOrderTypeUpdateResponseDTO extends BaseDTO{
    private GWorkOrderType workRecord;

    public GWorkOrderType getWorkRecord() {
        return workRecord;
    }

    public void setWorkRecord(GWorkOrderType workRecord) {
        this.workRecord = workRecord;
    }
}
