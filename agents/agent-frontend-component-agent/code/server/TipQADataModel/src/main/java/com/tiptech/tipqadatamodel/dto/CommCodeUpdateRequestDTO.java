// LINT_TAG DE21B91CB6964AC6123DB35E1BDB34C0761F13B3AE6C73C5C96F9102677E71FE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GCommCode;

/**
 *
 * @author rs
 */
public class CommCodeUpdateRequestDTO extends BaseRequestDTO{
    private GCommCode commRecord;
    private boolean isNew;
    @JsonProperty("isReactivating")
    private boolean isReactivating;

    public GCommCode getCommRecord() {
        return commRecord;
    }

    public void setCommRecord(GCommCode commRecord) {
        this.commRecord = commRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isReactivating() {
        return isReactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.isReactivating = reactivating;
    }
}
