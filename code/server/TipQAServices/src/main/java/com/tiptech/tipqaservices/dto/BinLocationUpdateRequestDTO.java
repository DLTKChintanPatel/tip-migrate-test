// LINT_TAG DC838C3563F09BB99A994AE27618147B650FE16F503D2B41914396B336F78B71
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GBinLocationCodes;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author rs
 */
public class BinLocationUpdateRequestDTO extends BaseRequestDTO{
    private GBinLocationCodes binRecord;
    private Boolean isNew;

    public GBinLocationCodes getBinRecord() {
        return binRecord;
    }

    public void setBinRecord(GBinLocationCodes binRecord) {
        this.binRecord = binRecord;
    }

    public Boolean getIsNew() {
        return isNew;
    }

    public void setIsNew(Boolean isNew) {
        this.isNew = isNew;
    }

}
