// LINT_TAG D0CBB6C6E767E738CB66692F76CD7655110EA9544FA3F795DAEB70169325FF23
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmJobCode;

/**
 *
 * @author rs
 */
public class JobTypeUpdateRequestDTO extends BaseRequestDTO{
    private TmJobCode jobTypeRecord;
    private Boolean isNew;
    private boolean isReactivating;

    public TmJobCode getJobTypeRecord() {
        return jobTypeRecord;
    }

    public void setJobTypeRecord(TmJobCode jobTypeRecord) {
        this.jobTypeRecord = jobTypeRecord;
    }

    public Boolean getIsNew() {
        return isNew;
    }

    public void setIsNew(Boolean isNew) {
        this.isNew = isNew;
    }

    public boolean getIsReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean reactivating) {
        isReactivating = reactivating;
    }
}
