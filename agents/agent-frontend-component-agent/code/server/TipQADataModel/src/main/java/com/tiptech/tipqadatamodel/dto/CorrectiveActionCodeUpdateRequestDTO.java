// LINT_TAG 37354F03E4BF31B3D292D2A7CAFE458636492C2EF54B3441FB8919CBB0803625
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GCaCode;

/**
 *
 * @author rs
 */
public class CorrectiveActionCodeUpdateRequestDTO extends BaseRequestDTO{
    private boolean isNew;
    private GCaCode correctiveRecord; 
    @JsonProperty("isReactivating")
    private boolean isReactivating;

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public GCaCode getCorrectiveRecord() {
        return correctiveRecord;
    }

    public void setCorrectiveRecord(GCaCode correctiveRecord) {
        this.correctiveRecord = correctiveRecord;
    }

    public boolean isReactivating() {
        return isReactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.isReactivating = reactivating;
    }
}
