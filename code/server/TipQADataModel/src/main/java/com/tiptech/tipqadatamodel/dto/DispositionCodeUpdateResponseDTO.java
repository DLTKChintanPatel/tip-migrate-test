// LINT_TAG 967CB48F429EC76DFA032435FE05FDF57224145CCC14D4F635B4674A582D9AA2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDispCodes;

/**
 *
 * @author rs
 */
public class DispositionCodeUpdateResponseDTO extends BaseDTO{
    private GDispCodes dispositionRecord;

    public GDispCodes getDispositionRecord() {
        return dispositionRecord;
    }

    public void setDispositionRecord(GDispCodes dispositionRecord) {
        this.dispositionRecord = dispositionRecord;
    }
    
}
