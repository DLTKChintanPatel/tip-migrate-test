// LINT_TAG 56A41822BD0E2A84319114E6CE62EF070CD69233CA81A4A1FB62CA00ED4BE26F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;

import java.util.List;

public class ApqProcessReportTypeRelListResponseDTO extends BaseDTO {
    private List<ApqTypeRptTypeRel> apqTypeReportTypeRelList;

    public List<ApqTypeRptTypeRel> getApqTypeReportTypeRelList() {
        return apqTypeReportTypeRelList;
    }

    public void setApqTypeReportTypeRelList(List<ApqTypeRptTypeRel> apqTypeReportTypeRelList) {
        this.apqTypeReportTypeRelList = apqTypeReportTypeRelList;
    }
}
