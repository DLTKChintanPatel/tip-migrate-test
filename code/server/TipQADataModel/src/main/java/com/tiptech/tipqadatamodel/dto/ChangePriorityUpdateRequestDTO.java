// LINT_TAG 7BF3B1A9B9400BEE4ED0EE477390BDD02E74A8EF619E940566E60438D2EC05FD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangePriority;

public class ChangePriorityUpdateRequestDTO extends BaseRequestDTO{
    private CmChangePriority changePriorityRecord;
    private boolean isNew;

    public CmChangePriority getChangePriorityRecord() {
        return changePriorityRecord;
    }

    public void setChangePriorityRecord(CmChangePriority changePriorityRecord) {
        this.changePriorityRecord = changePriorityRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean aNew) {
        this.isNew = aNew;
    }
}
