// LINT_TAG D45B868FC272D375E50A3BBC0CB0243179BC5B9EB7E667F9FDD6627F1DB91232
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmProcessReport;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmProcessReportListResponseDTO extends BaseDTO{
    List<CmProcessReport> cmProcessReportList;

    public List<CmProcessReport> getCmProcessReportList() {
        return cmProcessReportList;
    }

    public void setCmProcessReportList(List<CmProcessReport> cmProcessReportList) {
        this.cmProcessReportList = cmProcessReportList;
    }
}
