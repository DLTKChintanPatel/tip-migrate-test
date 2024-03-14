// LINT_TAG E85E32AF6AB0FEF85593CB4C8B43DDF668AF593EEDA62E9510F2CA2BBCAE2E23
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnLogEventSummaryDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class LogEventSummaryListResponseDTO extends BaseDTO{
    private List<SnLogEventSummaryDTO> summaryList;

    public List<SnLogEventSummaryDTO> getSummaryList() {
        return summaryList;
    }

    public void setSummaryList(List<SnLogEventSummaryDTO> summaryList) {
        this.summaryList = summaryList;
    }
}
