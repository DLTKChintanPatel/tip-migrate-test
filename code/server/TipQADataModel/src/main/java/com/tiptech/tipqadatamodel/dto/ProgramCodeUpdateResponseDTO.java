// LINT_TAG A72D5E2479903B0B982F9C972B928E2E84D35E32AA73054F6DB95C3CC7B0A2D1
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
public class ProgramCodeUpdateResponseDTO extends BaseDTO{
    private GProgramCode programRecord;

    public GProgramCode getProgramRecord() {
        return programRecord;
    }

    public void setProgramRecord(GProgramCode programRecord) {
        this.programRecord = programRecord;
    }
}
