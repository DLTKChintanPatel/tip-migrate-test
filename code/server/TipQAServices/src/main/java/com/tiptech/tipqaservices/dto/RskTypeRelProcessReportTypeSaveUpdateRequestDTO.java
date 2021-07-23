// LINT_TAG 2E6C2D482B2B621348ED07FA3F6B1BCB37DC3F12862ACC2A02AAD862391426DA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskTypeRelProcessReportTypeSaveUpdateRequestDTO extends BaseRequestDTO {
    private RskTypeRptTypeRel rskTypeProcessReportRelRecord;

    public RskTypeRptTypeRel getRskTypeProcessReportRelRecord() {
        return rskTypeProcessReportRelRecord;
    }

    public void setRskTypeProcessReportRelRecord(RskTypeRptTypeRel rskTypeProcessReportRelRecord) {
        this.rskTypeProcessReportRelRecord = rskTypeProcessReportRelRecord;
    }
}
