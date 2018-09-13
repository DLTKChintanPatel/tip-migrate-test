// LINT_TAG B7D5E7A1C7C62DE25B3217921C7A79A7961B93CEB4DD76DB50C0935BE8B6A273
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GBinLocationCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class BinLocationUpdateResponseDTO extends BaseDTO{
    private GBinLocationCodes binRecord;

    public GBinLocationCodes getBinRecord() {
        return binRecord;
    }

    public void setBinRecord(GBinLocationCodes binRecord) {
        this.binRecord = binRecord;
    }
}
