// LINT_TAG 1F13C7C70628AFBE378873228C5AEB695BB469F46C9F832E3760EAA0D36DC864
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
