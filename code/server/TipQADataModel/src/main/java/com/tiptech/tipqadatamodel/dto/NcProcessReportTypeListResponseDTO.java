// LINT_TAG 2B0446734A3D6F7EC888FAAF04DB6D04F6AE48FA23F95FB60275C87858F5082C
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
