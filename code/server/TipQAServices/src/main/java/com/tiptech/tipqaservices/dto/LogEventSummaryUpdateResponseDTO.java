// LINT_TAG D6C6696E46D77E502621FE2E8B1DFB93DEBEAAFF1B9411031CF15B98AE748F88
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnLogEventSummary;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class LogEventSummaryUpdateResponseDTO extends BaseDTO{
    private SnLogEventSummary logEventSummary;

    public SnLogEventSummary getLogEventSummary() {
        return logEventSummary;
    }

    public void setLogEventSummary(SnLogEventSummary logEventSummary) {
        this.logEventSummary = logEventSummary;
    }
}
