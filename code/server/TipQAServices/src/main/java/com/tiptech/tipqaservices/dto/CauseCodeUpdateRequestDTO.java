// LINT_TAG 5047B09A479CC19943D5A53534258D9ECFC4CBB338E66099EB6F84594CEC05E6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author rs
 */
public class CauseCodeUpdateRequestDTO extends BaseRequestDTO{
    private GCauseCodes causeRecord;
    private Boolean isNew;
    @JsonProperty("isReactivating")
    private Boolean isReactivating;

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

    public Boolean getReactivating() {
        return isReactivating;
    }

    public void setReactivating(Boolean reactivating) {
        this.isReactivating = reactivating;
    }
}
