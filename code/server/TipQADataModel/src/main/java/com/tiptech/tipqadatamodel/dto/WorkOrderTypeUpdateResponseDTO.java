// LINT_TAG F3907D9CFD4A1D791A9628A226A3FC0EE0C5475F7D654C8FF65CE47EBFC03EA6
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
