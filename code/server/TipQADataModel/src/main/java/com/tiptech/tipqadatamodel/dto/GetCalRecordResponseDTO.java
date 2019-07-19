// LINT_TAG 6A2FA0AA0F08A7BCF77D147D44068A73577D4EBCB855A485F4D13AD22636FE3E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtCalRecord;

/**
 *
 * @author rs
 */
public class GetCalRecordResponseDTO extends BaseDTO {
    private GtCalRecord gtCalRecord;

    public GtCalRecord getGtCalRecord() {
        return gtCalRecord;
    }

    public void setGtCalRecord(GtCalRecord gtCalRecord) {
        this.gtCalRecord = gtCalRecord;
    }
}
