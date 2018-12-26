// LINT_TAG E4EF0AFEE3DECE1B33946A1660CC681D6D0D6FAB64DB0E3C9B0C685A5D2DFF49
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
