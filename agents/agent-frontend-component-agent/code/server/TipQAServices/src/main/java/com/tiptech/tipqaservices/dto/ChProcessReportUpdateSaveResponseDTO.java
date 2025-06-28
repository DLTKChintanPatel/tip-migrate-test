// LINT_TAG AACB98895167FB76A2E1BF0ABF75B17376F829D0D90095D985C649127C486EC8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChProcessReportFullDTO;


public class ChProcessReportUpdateSaveResponseDTO extends BaseDTO{
    private ChProcessReportFullDTO chProcessReport;

    public void setChProcessReport(ChProcessReportFullDTO chProcessReport) {
        this.chProcessReport = chProcessReport;
    }

    public ChProcessReportFullDTO getChProcessReport() {
        return chProcessReport;
    }
}
