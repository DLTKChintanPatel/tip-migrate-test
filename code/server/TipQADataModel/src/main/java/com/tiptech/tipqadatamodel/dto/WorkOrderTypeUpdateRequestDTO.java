// LINT_TAG CFD758397C5E3471CD478AD38A535638C6DA0CAB2EB3A630823FAAA8F2B5AFFC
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
public class WorkOrderTypeUpdateRequestDTO extends BaseRequestDTO{
    private GWorkOrderType workRecord;
    private boolean isNew;

    public GWorkOrderType getWorkRecord() {
        return workRecord;
    }

    public void setWorkRecord(GWorkOrderType workRecord) {
        this.workRecord = workRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
