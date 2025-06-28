// LINT_TAG 1D3E407EE35193884A0D2B7AF77558345C1D94056BFB9C7635B3E7C39CFC00C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;



/**
 *
 * @author rs
 */
public class ProcessCodeUpdateRequestDTO extends BaseRequestDTO{
    private GProcessCodes processRecord;
    private boolean isNew;
    @JsonProperty("isReactivating")
    private boolean isReactivating;

    public GProcessCodes getProcessRecord() {
        return processRecord;
    }

    public void setProcessRecord(GProcessCodes processRecord) {
        this.processRecord = processRecord;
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
