// LINT_TAG 6AC7973C6425E0838272A89E98B2D3CCD4767517AEA8BBC89A56A62483B16F1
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
