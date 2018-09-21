// LINT_TAG 995026B8EDE58B9DF9987CC694B137FFEAAF888295EDEC16E560941606EEEFC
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
