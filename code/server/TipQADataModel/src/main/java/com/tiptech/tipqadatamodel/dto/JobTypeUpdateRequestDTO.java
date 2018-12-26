// LINT_TAG 87000D0A148E934E974B29299BF7B92317413DA20ECC40F02C4332B1F2D7777D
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
}
