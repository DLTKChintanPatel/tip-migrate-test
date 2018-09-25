// LINT_TAG 5EC9C103E45A1CDCD6CC5F3F60A8295C32DBEF1EA71C041424C3F1F7319E7568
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
