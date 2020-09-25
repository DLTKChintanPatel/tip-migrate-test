// LINT_TAG 42AA5FF42E68C4602371AA7CF0348668DB104F88C326EE4BD9172FFDAC7E57E4
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqProcessReport;

import java.util.List;

public class ApqProcessReportListResponseDTO extends BaseDTO {
    private List<ApqProcessReport> apqReportTypeList;

    public List<ApqProcessReport> getApqReportTypeList() {
        return apqReportTypeList;
    }

    public void setApqReportTypeList(List<ApqProcessReport> apqReportTypeList) {
        this.apqReportTypeList = apqReportTypeList;
    }
}
