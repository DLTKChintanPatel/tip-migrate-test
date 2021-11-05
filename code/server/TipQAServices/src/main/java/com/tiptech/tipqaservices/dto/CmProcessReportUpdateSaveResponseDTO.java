// LINT_TAG EDCA0B7EC8C136CC2DB87C479FF26004EF228762637DA7907E4C2B293D8FE439
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmProcessReport;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CmProcessReportUpdateSaveResponseDTO extends BaseDTO {
    private  CmProcessReport cmProcessReportRecord;

    public CmProcessReport getCmProcessReportRecord() {
        return cmProcessReportRecord;
    }

    public void setCmProcessReportRecord(CmProcessReport cmProcessReportRecord) {
        this.cmProcessReportRecord = cmProcessReportRecord;
    }
}
