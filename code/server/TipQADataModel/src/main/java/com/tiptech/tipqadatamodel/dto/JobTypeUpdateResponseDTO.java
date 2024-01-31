// LINT_TAG A08FAD1F20E5E5C6D11E0E028904374E99E04777EECB7EEB9EE2E89ABE3E29C7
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
public class JobTypeUpdateResponseDTO extends BaseDTO{
    private TmJobCode jobTypeRecord;

    public TmJobCode getJobTypeRecord() {
        return jobTypeRecord;
    }

    public void setJobTypeRecord(TmJobCode jobTypeRecord) {
        this.jobTypeRecord = jobTypeRecord;
    }
}
