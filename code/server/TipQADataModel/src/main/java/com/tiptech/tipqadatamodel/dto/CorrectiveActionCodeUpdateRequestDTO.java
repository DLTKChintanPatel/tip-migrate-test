// LINT_TAG D0D6BB800F3CD6A22B759C783D661E23CF0391FAE2D0C179CCDA25A5920AE746
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCaCode;

/**
 *
 * @author rs
 */
public class CorrectiveActionCodeUpdateRequestDTO extends BaseRequestDTO{
    private boolean isNew;
    private GCaCode correctiveRecord; 

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public GCaCode getCorrectiveRecord() {
        return correctiveRecord;
    }

    public void setCorrectiveRecord(GCaCode correctiveRecord) {
        this.correctiveRecord = correctiveRecord;
    }
}
