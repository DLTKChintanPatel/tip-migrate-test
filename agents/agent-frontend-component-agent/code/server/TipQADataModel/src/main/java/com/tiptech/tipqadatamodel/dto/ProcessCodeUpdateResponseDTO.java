// LINT_TAG D37DCE6F1A8B168837A2D8D369D5F7333F27966DA3120EBA51FF8B45DD3368CA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GProcessCodes;

/**
 *
 * @author rs
 */
public class ProcessCodeUpdateResponseDTO extends BaseDTO{
    private GProcessCodes processRecord;

    public GProcessCodes getProcessRecord() {
        return processRecord;
    }

    public void setProcessRecord(GProcessCodes processRecord) {
        this.processRecord = processRecord;
    }
}
