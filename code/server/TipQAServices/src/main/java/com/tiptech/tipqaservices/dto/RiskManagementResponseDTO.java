// LINT_TAG 35B2255D65DCE313B262D1A31D914AF200317896C535114C818F6B67CE533E5D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class RiskManagementResponseDTO extends BaseDTO {
    private RskRecord rskRecord;
    private RskTypeHist rskType;
    private RskAdditionalInfoDTO additionalInfo;
    private boolean isRskViewOnly;

    public RskRecord getRskRecord() {
        return rskRecord;
    }

    public void setRskRecord(RskRecord rskRecord) {
        this.rskRecord = rskRecord;
    }

    public RskTypeHist getRskType() {
        return rskType;
    }

    public void setRskType(RskTypeHist rskType) {
        this.rskType = rskType;
    }

    public RskAdditionalInfoDTO getAdditionalInfo() {
        return additionalInfo;
    }

    public void setAdditionalInfo(RskAdditionalInfoDTO additionalInfo) {
        this.additionalInfo = additionalInfo;
    }

    public boolean isRskViewOnly() {
        return isRskViewOnly;
    }

    public void setRskViewOnly(boolean rskViewOnly) {
        isRskViewOnly = rskViewOnly;
    }
}
