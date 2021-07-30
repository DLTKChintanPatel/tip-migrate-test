// LINT_TAG 56A41822BD0E2A84319114E6CE62EF070CD69233CA81A4A1FB62CA00ED4BE26F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;

import java.util.List;

public class RskProcessReportTypeRelListResponseDTO extends BaseDTO {
    private List<RskTypeRptTypeRel> rskTypeReportTypeRelList;

    public List<RskTypeRptTypeRel> getRskTypeReportTypeRelList() {
        return rskTypeReportTypeRelList;
    }

    public void setRskTypeReportTypeRelList(List<RskTypeRptTypeRel> rskTypeReportTypeRelList) {
        this.rskTypeReportTypeRelList = rskTypeReportTypeRelList;
    }
}
