// LINT_TAG 56A41822BD0E2A84319114E6CE62EF070CD69233CA81A4A1FB62CA00ED4BE26F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeProcessReportRel;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;

import java.util.List;

public class RskTypeRelProcessReportListResponseDTO extends BaseDTO {
    private List<RskTypeRptTypeRel> rskTypeProcessReportRelList;

    public List<RskTypeRptTypeRel> getRskTypeProcessReportRelList() {
        return rskTypeProcessReportRelList;
    }

    public void setRskTypeProcessReportRelList(List<RskTypeRptTypeRel> rskTypeProcessReportRelList) {
        this.rskTypeProcessReportRelList = rskTypeProcessReportRelList;
    }
}
