/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class CauseCodeUpdateResponseDTO extends BaseDTO{
    private GCauseCodes causeRecord;

    public GCauseCodes getCauseRecord() {
        return causeRecord;
    }

    public void setCauseRecord(GCauseCodes causeRecord) {
        this.causeRecord = causeRecord;
    }
}
