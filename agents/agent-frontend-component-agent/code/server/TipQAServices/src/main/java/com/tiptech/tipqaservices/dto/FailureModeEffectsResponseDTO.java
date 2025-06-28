// LINT_TAG C17006B46180E7D0B2BFCC0F1FDB220F4C7930E4F92DA102AB249809B6EBA29B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.FmeTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class FailureModeEffectsResponseDTO extends BaseDTO {
    private FmeRecord fmeRecord;
    private FmeTypeHist fmeType;
    private FmeAdditionalInfoDTO additionalInfo;
    private boolean isFmeViewOnly;

    public FmeRecord getFmeRecord() {
        return fmeRecord;
    }

    public void setFmeRecord(FmeRecord fmeRecord) {
        this.fmeRecord = fmeRecord;
    }

    public FmeTypeHist getFmeType() {
        return fmeType;
    }

    public void setFmeType(FmeTypeHist fmeType) {
        this.fmeType = fmeType;
    }

    public FmeAdditionalInfoDTO getAdditionalInfo() {
        return additionalInfo;
    }

    public void setAdditionalInfo(FmeAdditionalInfoDTO additionalInfo) {
        this.additionalInfo = additionalInfo;
    }

    public boolean isFmeViewOnly() {
        return isFmeViewOnly;
    }

    public void setFmeViewOnly(boolean fmeViewOnly) {
        isFmeViewOnly = fmeViewOnly;
    }
}
