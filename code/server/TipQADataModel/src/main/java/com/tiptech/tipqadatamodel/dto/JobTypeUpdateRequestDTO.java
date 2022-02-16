// LINT_TAG F4A2ECC58DB17178477F3B12F802E7D8E450825CA2CF5EC139E2B522B4002461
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
    private boolean reactivating;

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

    public boolean isReactivating() {
        return reactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.reactivating = reactivating;
    }
}
