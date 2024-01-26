/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GStandardDisp;

/**
 *
 * @author rs
 */
public class StandardDispositionUpdateResponseDTO extends BaseDTO{
    private GStandardDisp dispositionRecord;

    public GStandardDisp getDispositionRecord() {
        return dispositionRecord;
    }

    public void setDispositionRecord(GStandardDisp dispositionRecord) {
        this.dispositionRecord = dispositionRecord;
    }
}
