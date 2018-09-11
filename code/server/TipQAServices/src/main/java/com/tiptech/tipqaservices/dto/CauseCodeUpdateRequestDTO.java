/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author rs
 */
public class CauseCodeUpdateRequestDTO extends BaseRequestDTO{
    private GCauseCodes causeRecord;
    private Boolean isNew;

    public GCauseCodes getCauseRecord() {
        return causeRecord;
    }

    public void setCauseRecord(GCauseCodes causeRecord) {
        this.causeRecord = causeRecord;
    }

    public Boolean getIsNew() {
        return isNew;
    }

    public void setIsNew(Boolean isNew) {
        this.isNew = isNew;
    }
}
