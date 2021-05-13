// LINT_TAG F2E9CAB818B44E52C6008100D49AAF7A85B92B3C07D4B502B02C0AD6EED8D1D9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class FmeTaskPlanDataSourceDTO {
    List<FmeTaskPlanReportDTO> fmeSummaryList;
    List<FmeTaskPlanReportDTO> fmeTreeList;

    public List<FmeTaskPlanReportDTO> getFmeSummaryList() {
        return fmeSummaryList;
    }

    public void setFmeSummaryList(List<FmeTaskPlanReportDTO> fmeSummaryList) {
        this.fmeSummaryList = fmeSummaryList;
    }

    public List<FmeTaskPlanReportDTO> getFmeTreeList() {
        return fmeTreeList;
    }

    public void setFmeTreeList(List<FmeTaskPlanReportDTO> fmeTreeList) {
        this.fmeTreeList = fmeTreeList;
    }
}
