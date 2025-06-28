// LINT_TAG 4FC667CE1031C287C18102F9F6FF4300DDCB1CDC174ADF9D0965BC4FFCDCF259
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GBinLocationCodes;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author rs
 */
public class BinLocationUpdateRequestDTO extends BaseRequestDTO{
    private GBinLocationCodes binRecord;
    private Boolean isNew;
    @JsonProperty("isReactivating")
    private Boolean isReactivating;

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

    public Boolean getReactivating() {
        return isReactivating;
    }

    public void setReactivating(Boolean reactivating) {
        this.isReactivating = reactivating;
    }
}
