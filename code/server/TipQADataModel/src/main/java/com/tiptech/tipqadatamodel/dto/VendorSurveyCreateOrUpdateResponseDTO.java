// LINT_TAG 8AFCD1D0E39EAE8B838AD5FB11C96F2D6ECD652CEA73AF3D34A3ABD95593D615
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GVendorSurvey;

/**
 *
 * @author jmc
 */
public class VendorSurveyCreateOrUpdateResponseDTO extends BaseDTO{
    private boolean isSuccess;
    private GVendorSurvey smRecord;
    private boolean validationFailed;

    public boolean isIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

    public GVendorSurvey getSmRecord() {
        return smRecord;
    }

    public void setSmRecord(GVendorSurvey smRecord) {
        this.smRecord = smRecord;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public boolean isValidationFailed() {
        return validationFailed;
    }

    public void setValidationFailed(boolean validationFailed) {
        this.validationFailed = validationFailed;
    }

    @Override
    public String toString() {
        return "VendorSurveyCreateOrUpdateResponseDTO{" + "isSuccess=" + isSuccess + ", smRecord=" + smRecord + '}';
    }
    
}
