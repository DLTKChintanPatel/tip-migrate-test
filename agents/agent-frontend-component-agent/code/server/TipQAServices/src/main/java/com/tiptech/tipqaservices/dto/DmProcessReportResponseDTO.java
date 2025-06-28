// LINT_TAG 9495DD95F630DEB7297D2135D586C19C7D5C0080672F0E360029C973482C658B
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
