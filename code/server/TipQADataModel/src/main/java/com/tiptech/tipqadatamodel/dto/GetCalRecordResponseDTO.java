// LINT_TAG BBBA0AD28B557DEF131F4C0B1C236CE93718AC6FBC23D457C6CCA938918F19A8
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
