// LINT_TAG D111F2D3AB95C430026BA36098419D507122589234CFBD85E9854642B7239011
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqProcessReport;

import java.util.List;

public class ApqProcessReportTypeListResponseDTO extends BaseDTO{
    private List<ApqProcessReport> processReportList;

    public List<ApqProcessReport> getProcessReportList() {
        return processReportList;
    }

    public void setProcessReportList(List<ApqProcessReport> processReportList) {
        this.processReportList = processReportList;
    }
}
