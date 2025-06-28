// LINT_TAG 35B2255D65DCE313B262D1A31D914AF200317896C535114C818F6B67CE533E5D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ChangeManagementResponseDTO extends BaseDTO {
    private CmRecord cmRecord;
    private CmTypeHist cmType;
    private CmAdditionalInfoDTO additionalInfo;
    private boolean isCmViewOnly;

    public CmRecord getCmRecord() {
        return cmRecord;
    }

    public void setCmRecord(CmRecord cmRecord) {
        this.cmRecord = cmRecord;
    }

    public CmTypeHist getCmType() {
        return cmType;
    }

    public void setCmType(CmTypeHist cmType) {
        this.cmType = cmType;
    }

    public CmAdditionalInfoDTO getAdditionalInfo() {
        return additionalInfo;
    }

    public void setAdditionalInfo(CmAdditionalInfoDTO additionalInfo) {
        this.additionalInfo = additionalInfo;
    }

    public boolean isCmViewOnly() {
        return isCmViewOnly;
    }

    public void setCmViewOnly(boolean cmViewOnly) {
        isCmViewOnly = cmViewOnly;
    }
}
