// LINT_TAG 31BBCB3875D26C80EF0CF15C8E9096D4723028CDD5E3E562B71C0E9680000DF7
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
public class ProgramCodeResponseDTO extends BaseDTO{
    private GProgramCode programRecord;

    public GProgramCode getProgramRecord() {
        return programRecord;
    }

    public void setProgramRecord(GProgramCode programRecord) {
        this.programRecord = programRecord;
    }
}
