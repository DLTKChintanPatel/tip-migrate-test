// LINT_TAG 50D52058E870EBD83BB634F8A83989F5FEF1341AC77CAA016FD2E4E785661B16
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeFailureMode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class FailureModeListResponseDTO extends BaseDTO{
    private List<FmeFailureMode> failureModeList;

    public List<FmeFailureMode> getFailureModeList() {
        return failureModeList;
    }

    public void setFailureModeList(List<FmeFailureMode> failureModeList) {
        this.failureModeList = failureModeList;
    }
}
