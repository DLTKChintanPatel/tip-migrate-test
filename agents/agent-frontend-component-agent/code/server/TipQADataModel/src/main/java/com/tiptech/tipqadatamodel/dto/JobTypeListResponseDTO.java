// LINT_TAG E37203DAF8810926CAECDA2F16B8BCC1B2CD6457281593656EACC142FE6AF2DE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmJobCode;
import java.util.List;

/**
 *
 * @author rs
 */
public class JobTypeListResponseDTO extends BaseDTO{
    private List<TmJobCode> jobCodeList;

    public List<TmJobCode> getJobCodeList() {
        return jobCodeList;
    }

    public void setJobCodeList(List<TmJobCode> jobCodeList) {
        this.jobCodeList = jobCodeList;
    }
}
