// LINT_TAG 5ECD21A59D16F3F7539C7AD28DA46015D30947ABB3E1BABA0084F477CFEEDD97
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmProcessReport;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author CSD5596
 */
public class DmProcessReportResponseDTO extends BaseDTO {

    private DmProcessReport dmProcessReport;

    private List<DmProcessReport> dmProcessReportList;

    public DmProcessReport getDmProcessReport() {
        return dmProcessReport;
    }

    public void setDmProcessReport(DmProcessReport dmProcessReport) {
        this.dmProcessReport = dmProcessReport;
    }

    public List<DmProcessReport> getDmProcessReportList() {
        return dmProcessReportList;
    }

    public void setDmProcessReportList(List<DmProcessReport> dmProcessReportList) {
        this.dmProcessReportList = dmProcessReportList;
    }
}
