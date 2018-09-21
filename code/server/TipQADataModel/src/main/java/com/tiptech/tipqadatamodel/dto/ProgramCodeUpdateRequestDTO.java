// LINT_TAG 288B547D368FF8A926B8221BF446A90BE37E5C90E3B27A4770746EAB66C1331
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GProgramCode;

/**
 *
 * @author rs
 */
public class ProgramCodeUpdateRequestDTO extends BaseRequestDTO{
    private GProgramCode programRecord;
    private boolean isNew;

    public GProgramCode getProgramRecord() {
        return programRecord;
    }

    public void setProgramRecord(GProgramCode programRecord) {
        this.programRecord = programRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
