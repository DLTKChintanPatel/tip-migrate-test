// LINT_TAG 63D25C90387FAF7AFDA84E36EB3AD6B795E2BF38FE8960B8E2C82ACBE218B6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class ApqTaskPlanDataSourceDTO {
    List<ApqTaskPlanReportDTO> apqSummaryList;
    List<ApqTaskPlanReportDTO> apqTreeList;

    public List<ApqTaskPlanReportDTO> getApqSummaryList() {
        return apqSummaryList;
    }

    public void setApqSummaryList(List<ApqTaskPlanReportDTO> apqSummaryList) {
        this.apqSummaryList = apqSummaryList;
    }

    public List<ApqTaskPlanReportDTO> getApqTreeList() {
        return apqTreeList;
    }

    public void setApqTreeList(List<ApqTaskPlanReportDTO> apqTreeList) {
        this.apqTreeList = apqTreeList;
    }
}
