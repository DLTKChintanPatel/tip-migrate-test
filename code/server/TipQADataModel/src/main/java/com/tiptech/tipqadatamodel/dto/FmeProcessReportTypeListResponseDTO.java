// LINT_TAG C34A42A752FBF170178D1D64BF48F419671DF705927C3D9A7DB5096360E56EE9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeProcessReport;

import java.util.List;

public class FmeProcessReportTypeListResponseDTO extends BaseDTO{
    private List<FmeProcessReport> processReportList;

    public List<FmeProcessReport> getProcessReportList() {
        return processReportList;
    }

    public void setProcessReportList(List<FmeProcessReport> processReportList) {
        this.processReportList = processReportList;
    }
}
