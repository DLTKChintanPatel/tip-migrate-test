// LINT_TAG 8F045C012954EDA86EE59930B2CA08E2EDB5802ADC5AF79A1D895F56E636CA58
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeProcessReport;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class FmeProcessReportListResponseDTO extends BaseDTO{
    List<FmeProcessReport> fmeProcessReportList;

    public List<FmeProcessReport> getFmeProcessReportList() {
        return fmeProcessReportList;
    }

    public void setFmeProcessReportList(List<FmeProcessReport> fmeProcessReportList) {
        this.fmeProcessReportList = fmeProcessReportList;
    }
}
