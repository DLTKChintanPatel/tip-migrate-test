// LINT_TAG 5F8EFE060CBFD22AC76EFC6AA819068EEA63E6636475BF5331A587822D093FF5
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
