// LINT_TAG 22B884260EC0108C95C18BDC966DDC0D88D7061606F63CAF6995960C52687BE1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangePriority;

public class ChangePriorityUpdateResponseDTO extends BaseDTO{
    private CmChangePriority changePriorityRecord;

    public CmChangePriority getChangePriorityRecord() {
        return changePriorityRecord;
    }

    public void setChangePriorityRecord(CmChangePriority changePriorityRecord) {
        this.changePriorityRecord = changePriorityRecord;
    }
}
