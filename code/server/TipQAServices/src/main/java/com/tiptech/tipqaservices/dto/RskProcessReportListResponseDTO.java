// LINT_TAG D8358EC0EDFE4B6EF77B6286942B95945A1076F13B0178F2A6C4D5162A45C077
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqadatamodel.domain.RskProcessReport;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class RskProcessReportListResponseDTO extends BaseDTO{
    List<RskProcessReport> rskProcessReportList;

    public List<RskProcessReport> getRskProcessReportList() {
        return rskProcessReportList;
    }

    public void setRskProcessReportList(List<RskProcessReport> rskProcessReportList) {
        this.rskProcessReportList = rskProcessReportList;
    }
}
