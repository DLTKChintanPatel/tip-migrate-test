// LINT_TAG 4A7EB130D369A151376D672F295335DAB623B91EAB0DE40409E7F10E99F67A0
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
