// LINT_TAG E54571BD50CC653CBB425DBED82D97EEF0004CB9F8CD3CF6EEBBE3730C0FBDC2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcProcessReport;
import java.util.List;

/**
 *
 * @author rs
 */
public class NcProcessReportTypeListResponseDTO extends BaseDTO{
    private List<NcProcessReport> processReportList;

    public List<NcProcessReport> getProcessReportList() {
        return processReportList;
    }

    public void setProcessReportList(List<NcProcessReport> processReportList) {
        this.processReportList = processReportList;
    }
}
