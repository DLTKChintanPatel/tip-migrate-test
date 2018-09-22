// LINT_TAG CE97C17EA2206289B4A1A632376035826ED6548103B87D605C9F5FBD09C794FD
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
