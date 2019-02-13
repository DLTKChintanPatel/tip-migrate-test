// LINT_TAG 19792E1F93A2E53BB21F87FEB7FF8C005D7BE91EEF8466229B80B6526C3646DB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmDocument;

/**
 *
 * @author rs
 */
public class DmRecordGetResponseDTO extends BaseDTO{
    private DmDocument dmRecord;

    public DmDocument getDmRecord() {
        return dmRecord;
    }

    public void setDmRecord(DmDocument dmRecord) {
        this.dmRecord = dmRecord;
    }
}
