// LINT_TAG CB39339BA0341CA54BBCC3D2DC4FFB55327F8F409B7B136FD6E89C7C5F8B18BE
package com.tiptech.tipqadatamodel.dto;
import com.tiptech.tipqadatamodel.domain.SrLetterDistribution;

public class SaveOrUpdateSrLetterDistributionRequestDTO {
    private SrLetterDistribution srLetterDistributionRecord;
    private boolean isNew;

    public SaveOrUpdateSrLetterDistributionRequestDTO() {
    }

    public SrLetterDistribution getSrLetterDistributionRecord() {
        return srLetterDistributionRecord;
    }

    public void setSrLetterDistributionRecord(SrLetterDistribution srLetterDistributionRecord) {
        this.srLetterDistributionRecord = srLetterDistributionRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean validate() throws Exception {
        boolean result;
        if (this.getSrLetterDistributionRecord().getBusinessUnit() == null || this.getSrLetterDistributionRecord().getDistributionName() == null) {
            String message = "Supplier Letter Distribution request expects a value for the following : \nReceived the values :\nBusiness Unit : " + this.getSrLetterDistributionRecord().getBusinessUnit()
                    + ":\nDistribution Name : " + this.getSrLetterDistributionRecord().getDistributionName();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
