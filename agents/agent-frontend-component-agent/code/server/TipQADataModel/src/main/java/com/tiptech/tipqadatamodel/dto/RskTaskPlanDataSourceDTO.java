// LINT_TAG 63D25C90387FAF7AFDA84E36EB3AD6B795E2BF38FE8960B8E2C82ACBE218B6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class RskTaskPlanDataSourceDTO {
    List<RskTaskPlanReportDTO> rskSummaryList;
    List<RskTaskPlanReportDTO> rskTreeList;

    public List<RskTaskPlanReportDTO> getRskSummaryList() {
        return rskSummaryList;
    }

    public void setRskSummaryList(List<RskTaskPlanReportDTO> rskSummaryList) {
        this.rskSummaryList = rskSummaryList;
    }

    public List<RskTaskPlanReportDTO> getRskTreeList() {
        return rskTreeList;
    }

    public void setRskTreeList(List<RskTaskPlanReportDTO> rskTreeList) {
        this.rskTreeList = rskTreeList;
    }
}
