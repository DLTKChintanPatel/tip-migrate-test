// LINT_TAG 10DD788C3DA31FA1A75410C19101DB1BA414070115CB8BD34B73417131DC2BCF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCommCode;

/**
 *
 * @author rs
 */
public class CommCodeUpdateResponseDTO extends BaseDTO{
    private GCommCode commRecord;

    public GCommCode getCommRecord() {
        return commRecord;
    }

    public void setCommRecord(GCommCode commRecord) {
        this.commRecord = commRecord;
    }
}
