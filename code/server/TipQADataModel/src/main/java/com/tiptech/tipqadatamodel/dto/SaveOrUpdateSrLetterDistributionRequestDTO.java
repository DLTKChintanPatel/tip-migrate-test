// LINT_TAG 3FA498190823C42864E79D8CDB46902B89085EDC0A7700BED4175D6B21CA9CD2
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
