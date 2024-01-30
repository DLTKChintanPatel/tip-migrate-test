// LINT_TAG DE5BDA841E610A5830C5D8BA8AB97EB6356193E5AF29C86097969D271B45CA5D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CmProcessReportFullDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class CmProcessReportUpdateSaveRequestDTO extends BaseRequestDTO {

    private CmProcessReportFullDTO cmProcessReportRecord;
    private boolean isNew;

    public CmProcessReportFullDTO getCmProcessReportRecord() {
        return cmProcessReportRecord;
    }

    public void setCmProcessReportRecord(CmProcessReportFullDTO cmProcessReportRecord) {
        this.cmProcessReportRecord = cmProcessReportRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean aNew) {
        isNew = aNew;
    }
}
