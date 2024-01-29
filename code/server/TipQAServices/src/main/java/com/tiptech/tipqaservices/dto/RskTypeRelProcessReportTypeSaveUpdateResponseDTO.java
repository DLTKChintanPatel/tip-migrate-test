// LINT_TAG 6D45E1494A7BD885166F8EA19C493F79C53450073AA4CF868808DF787084C796
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class RskTypeRelProcessReportTypeSaveUpdateResponseDTO extends BaseDTO {
    RskTypeRptTypeRel rskTypeProcessReportRelRecord;

    public RskTypeRptTypeRel getRskTypeProcessReportRelRecord() {
        return rskTypeProcessReportRelRecord;
    }

    public void setRskTypeProcessReportRelRecord(RskTypeRptTypeRel rskTypeProcessReportRelRecord) {
        this.rskTypeProcessReportRelRecord = rskTypeProcessReportRelRecord;
    }
}
