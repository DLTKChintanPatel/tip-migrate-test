// LINT_TAG 35B2255D65DCE313B262D1A31D914AF200317896C535114C818F6B67CE533E5D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class AdvProductQualityResponseDTO extends BaseDTO {
    private ApqRecord apqRecord;
    private ApqTypeHist apqType;
    private ApqAdditionalInfoDTO additionalInfo;
    private boolean isApqViewOnly;

    public ApqRecord getApqRecord() {
        return apqRecord;
    }

    public void setApqRecord(ApqRecord apqRecord) {
        this.apqRecord = apqRecord;
    }

    public ApqTypeHist getApqType() {
        return apqType;
    }

    public void setApqType(ApqTypeHist apqType) {
        this.apqType = apqType;
    }

    public ApqAdditionalInfoDTO getAdditionalInfo() {
        return additionalInfo;
    }

    public void setAdditionalInfo(ApqAdditionalInfoDTO additionalInfo) {
        this.additionalInfo = additionalInfo;
    }

    public boolean getIsApqViewOnly() {
        return isApqViewOnly;
    }

    public void setIsApqViewOnly(boolean apqViewOnly) {
        isApqViewOnly = apqViewOnly;
    }
}
