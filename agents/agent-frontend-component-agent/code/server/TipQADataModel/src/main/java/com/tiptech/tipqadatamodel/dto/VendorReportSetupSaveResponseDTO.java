package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GVendorReportSetup;

/**
 *
 * @author jmc
 */
public class VendorReportSetupSaveResponseDTO extends BaseDTO{
    private boolean isSuccess;
    private GVendorReportSetup smRecord;

    public boolean isIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

    public GVendorReportSetup getSmRecord() {
        return smRecord;
    }

    public void setSmRecord(GVendorReportSetup smRecord) {
        this.smRecord = smRecord;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
